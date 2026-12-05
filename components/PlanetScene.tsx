"use client";

import { useEffect, useRef } from "react";

/**
 * Full-viewport WebGL planet that sits behind the whole site.
 *
 * Ported from the "Ascend" brief: day/night Earth shader with city lights,
 * ocean glint and rim light, three drifting cloud shells, a soft blue
 * atmosphere halo, ambient motes, a twinkling starfield and golden radar-ping
 * land markers, finished with a bloom + corner-flame composite. The planet is
 * driven by scroll: it enters huge and low, zooms out and swings left to right.
 *
 * Assets: it looks for /planet/*.glb|png first (copy them there so the site does
 * not depend on anyone else's server) and then the public bucket from the brief.
 * If neither loads, it draws a procedural planet instead so the page never breaks.
 */

/**
 * Asset tiers, tried in this order:
 *  1. (optional) the original GLB planet from the brief. The bucket that hosts it is not
 *     reachable from every network, so it is OFF by default. To use it: copy planet.glb,
 *     planet-lights.glb and planet-clouds.png into /public/planet and set USE_ORIGINAL_GLB = true.
 *  2. Real Earth textures bundled in /public/planet (day, night lights, clouds) on a sphere.
 *  3. A procedural planet, only if the textures cannot load.
 */
const USE_ORIGINAL_GLB = false;
const REMOTE =
  "https://api.getlayers.ai/storage/v1/object/public/public/assets/ascend-d9857ad1f2";
const ASSETS = {
  planet: ["/planet/planet.glb", `${REMOTE}/planet.glb`],
  lights: ["/planet/planet-lights.glb", `${REMOTE}/planet-lights.glb`],
  clouds: ["/planet/planet-clouds.png", `${REMOTE}/planet-clouds.png`],
};
const TEXTURES = {
  day: { hi: "/planet/earth-day-2k.jpg", lo: "/planet/earth-day-1k.jpg" },
  night: { hi: "/planet/earth-night-2k.webp", lo: "/planet/earth-night-1k.webp" },
  clouds: { hi: "/planet/earth-clouds-1k.webp", lo: "/planet/earth-clouds-512.webp" },
};

const CONFIG = {
  rimColor: "#c4fff0", rimPower: 2.4, nightLights: 16, terrainDepth: 0.16, terrainShade: 0.9,
  oceanGlint: 0.55, oceanDeep: 0, oceanFlow: 3, oceanFlowSpeed: 0.8, oceanFlowScale: 2.1,
  glowColor: "#5aa8ff", glowIntensity: 3.2, planetRadius: 1.95, spin: 0.03, initRotation: 0.32,
  tilt: 0.37, autoRotate: 0,
  cloud1Height: 1.005, cloud1Opacity: 0.7, cloud1Spin: 0.06,
  cloud2Height: 1.03, cloud2Opacity: 0.5, cloud2Spin: 0.14,
  cloud3Height: 1.075, cloud3Opacity: 0.5, cloud3Spin: 0.1,
  bgColor: "#040a1e", flameColor: "#3a6cff", flameColor2: "#c1faff", flameAmt: 0.15,
  atmoColor: "#b8ffd8", atmoCount: 320, atmoSize: 22, atmoSpeed: 0.8,
  starColor: "#cfe0ff", starCount: 1400, starSize: 1.6, starFlicker: 1,
  markerColor: "#9dffcf", markerCount: 60, markerSize: 16, markerSpeed: 0.5,
};

type Stop = { p: number; v: number };
const STOPS_X: Stop[] = [{ p: 0, v: 0 }, { p: 0.32, v: -3.1 }, { p: 0.64, v: 3.2 }, { p: 1, v: 0 }];
const STOPS_Y: Stop[] = [{ p: 0, v: -1.05 }, { p: 0.32, v: 0.55 }, { p: 0.64, v: 0.45 }, { p: 1, v: 0.15 }];
const STOPS_S: Stop[] = [{ p: 0, v: 1.02 }, { p: 0.32, v: 1.0 }, { p: 0.64, v: 0.92 }, { p: 1, v: 1.12 }];

/**
 * Camera "poses" for the Earth. Home is the full scroll story; inner pages keep the same planet but park it
 * differently (low horizon, or off to one side) and let it sink slowly as the page scrolls. Changing page
 * glides between poses because the planet stays mounted.
 */
const pose3 = (x: [number, number], y: [number, number], sc: [number, number]) => ({
  x: [{ p: 0, v: x[0] }, { p: 1, v: x[1] }] as Stop[],
  y: [{ p: 0, v: y[0] }, { p: 1, v: y[1] }] as Stop[],
  s: [{ p: 0, v: sc[0] }, { p: 1, v: sc[1] }] as Stop[],
});
const POSE_DIM: Record<string, number> = { home: 1, horizon: 0.6, left: 0.68, right: 0.66 };
export type EarthPose = "home" | "horizon" | "left" | "right";
const POSES: Record<EarthPose, { x: Stop[]; y: Stop[]; s: Stop[] }> = {
  home: { x: STOPS_X, y: STOPS_Y, s: STOPS_S },
  horizon: pose3([0, 0.4], [-3.4, -5.6], [2.3, 2.6]),
  right: pose3([3.7, 2.6], [0.1, -1.9], [1.0, 0.85]),
  left: pose3([-3.7, -2.6], [0.1, -1.9], [1.0, 0.85]),
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
function sample(stops: Stop[], p: number) {
  if (p <= stops[0].p) return stops[0].v;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (p <= b.p) {
      const t = (p - a.p) / (b.p - a.p);
      const s = t * t * (3 - 2 * t);
      return a.v + (b.v - a.v) * s;
    }
  }
  return stops[stops.length - 1].v;
}

const SNOISE = /* glsl */ `
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0); const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy)); vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz); vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy); vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + 1.0 * C.xxx; vec3 x2 = x0 - i2 + 2.0 * C.xxx; vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0/7.0; vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);
  vec4 x_ = floor(j * ns.z); vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ *ns.x + ns.yyyy; vec4 y = y_ *ns.x + ns.yyyy; vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy); vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0; vec4 s1 = floor(b1)*2.0 + 1.0; vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy; vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy,h.x); vec3 p1 = vec3(a0.zw,h.y); vec3 p2 = vec3(a1.xy,h.z); vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0); m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}`;

const PLANET_FRAG = /* glsl */ `
#include <dithering_fragment>
{
  // Lush, healthy colour grade: green living land, clear turquoise sea, soft mint ice.
  vec3 dc = gl_FragColor.rgb;
  float lum0 = dot(dc, vec3(0.299, 0.587, 0.114));
  float sat0 = max(dc.r, max(dc.g, dc.b)) - min(dc.r, min(dc.g, dc.b));
  float water0 = smoothstep(-0.005, 0.03, dc.b - max(dc.r, dc.g));
  float ice0 = smoothstep(0.62, 0.86, lum0) * (1.0 - smoothstep(0.05, 0.2, sat0));
  float land0 = (1.0 - water0) * (1.0 - ice0);
  float canopy = 0.5 + 0.5 * snoise(vec3(vCustomUv * vec2(40.0, 20.0), 3.0));
  vec3 lush = mix(vec3(0.05, 0.36, 0.12), vec3(0.40, 0.78, 0.20), clamp(lum0 * 1.5 + canopy * 0.4 - 0.1, 0.0, 1.0));
  float dry = smoothstep(0.02, 0.2, dc.r - dc.b);
  lush = mix(lush, vec3(0.66, 0.74, 0.24), dry * 0.3);
  dc = mix(dc, lush * (0.8 + lum0 * 0.7), land0 * 0.3);
  float sea = clamp(lum0 * 3.2 + 0.25 * snoise(vec3(vCustomUv * vec2(24.0, 12.0), 9.0)), 0.0, 1.0);
  dc = mix(dc, mix(vec3(0.02, 0.30, 0.72), vec3(0.08, 0.72, 0.86), sea), water0 * 0.3);
  dc = mix(dc, vec3(0.93, 0.98, 1.0) * (1.0 + lum0 * 0.2), ice0 * 0.4);
  gl_FragColor.rgb = dc;
}
vec3 normalizedNormal = normalize(vNormal);
vec3 viewDir = normalize(vViewPosition);
float rim = 1.0 - max(dot(viewDir, normalizedNormal), 0.0);
rim = pow(rim, rimPower); rim = pow(rim, 1.5); rim *= 0.7;
vec3 currentColor = gl_FragColor.rgb;
float blueDom = currentColor.b - max(currentColor.r, currentColor.g);
float waterMask = clamp(smoothstep(-0.005, 0.03, blueDom), 0.0, 1.0);
float shimmer = snoise(vec3(vCustomUv.x * noiseScale + time * speedX, vCustomUv.y * noiseScale - time * speedY, time * speedZ));
gl_FragColor.rgb += waterMask * shimmer * 0.025;
float fT = time * oceanFlowSpeed * 4.0;
float fS = 4.0 * oceanFlowScale;
float warp = snoise(vec3(vCustomUv.x * fS - fT * 0.5, vCustomUv.y * fS + fT * 0.4, fT * 0.5));
float flow = snoise(vec3(vCustomUv.x * fS * 2.0 + fT * 0.6 + warp, vCustomUv.y * fS * 2.0 - fT * 0.5, fT * 0.7));
flow = warp * 0.6 + flow * 0.4;
gl_FragColor.rgb += waterMask * flow * 0.12 * oceanFlow;
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.01, 0.06, 0.16), waterMask * oceanDeep);
vec3 finalColor = mix(gl_FragColor.rgb, rimColor, rim);
gl_FragColor = vec4(finalColor, 1.0);
vec3 surfPos = -vViewPosition;
float terrH = dot(texture2D(map, vCustomUv).rgb, vec3(0.299, 0.587, 0.114));
vec3 sigX = dFdx(surfPos), sigY = dFdy(surfPos);
vec3 vR1 = cross(sigY, normalizedNormal), vR2 = cross(normalizedNormal, sigX);
float fDet = dot(sigX, vR1);
vec3 vGrad = sign(fDet) * (dFdx(terrH) * vR1 + dFdy(terrH) * vR2);
vec3 bumpedNormal = normalize(abs(fDet) * normalizedNormal - terrainDepth * vGrad);
vec3 shadeNormal = mix(bumpedNormal, normalizedNormal, waterMask);
vec3 cityLights = texture2D(nightBlendTexture, vCustomUv).rgb * gl_FragColor.rgb * nightLights;
vec3 viewSunDir = normalize(vec3(-0.9, 0.18, 0.4));
float ndl = dot(normalizedNormal, viewSunDir);
float dayAmt = smoothstep(-0.05, 0.35, ndl);
float relief = dot(shadeNormal, viewSunDir) - ndl;
gl_FragColor.rgb *= clamp(1.0 + relief * terrainShade * dayAmt, 0.55, 1.6);
float nightFactor  = smoothstep(0.18, -0.30, ndl);
float lightsFactor = smoothstep(0.30, -0.35, ndl);
gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * vec3(0.09, 0.13, 0.24), nightFactor);
gl_FragColor.rgb += cityLights * lightsFactor;
vec3 halfDir = normalize(viewSunDir + viewDir);
float ripple = snoise(vec3(vCustomUv * 240.0, time * 4.0));
float ndh = max(dot(normalizedNormal, halfDir) + ripple * 0.02, 0.0);
float glint = pow(ndh, 140.0);
gl_FragColor.rgb += glint * waterMask * dayAmt * oceanGlint * vec3(1.0, 0.97, 0.88);
gl_FragColor.rgb *= uDim;
`;

const CLOUD_FRAG = /* glsl */ `
#include <dithering_fragment>
gl_FragColor.rgb = vec3(1.0);
float cloudNoise = snoise(vec3(vCloudUv.x * noiseScale + uTime * uSpeedX + uPhase, vCloudUv.y * noiseScale - uTime * uSpeedY + uPhase, uTime * uSpeedZ + uPhase));
float cloudNdv = max(dot(normalize(vNormal), normalize(vViewPosition)), 0.0);
float cloudEdge = pow(1.0 - cloudNdv, 3.0);
float cloudMod = mix(cloudNoise, 1.0, cloudEdge);
float cloudNdl = dot(normalize(vNormal), normalize(vec3(-0.9, 0.18, 0.4)));
float cloudDay = 1.0 - smoothstep(0.30, -0.30, cloudNdl) * 0.9;
gl_FragColor.a *= cloudMod * uOpacity * cloudDay;
gl_FragColor.rgb *= uDim;
`;

export default function PlanetScene({ pose = "home" }: { pose?: EarthPose }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const poseRef = useRef<EarthPose>(pose);
  useEffect(() => {
    poseRef.current = pose;
  }, [pose]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const [THREE, { EffectComposer }, { RenderPass }, { UnrealBloomPass }, { ShaderPass }] = await Promise.all([
        import("three"),
        import("three/examples/jsm/postprocessing/EffectComposer.js"),
        import("three/examples/jsm/postprocessing/RenderPass.js"),
        import("three/examples/jsm/postprocessing/UnrealBloomPass.js"),
        import("three/examples/jsm/postprocessing/ShaderPass.js"),
      ]);
      if (disposed) return;
      const gltfLibs = USE_ORIGINAL_GLB
        ? await Promise.all([
            import("three/examples/jsm/loaders/GLTFLoader.js"),
            import("three/examples/jsm/loaders/DRACOLoader.js"),
          ])
        : null;
      if (disposed) return;

      // Lighter scene on phones and tablets.
      const mobile = window.innerWidth < 900 || window.matchMedia("(pointer: coarse)").matches;
      const COUNTS = {
        stars: mobile ? 500 : CONFIG.starCount,
        motes: mobile ? 120 : CONFIG.atmoCount,
        markers: mobile ? 30 : CONFIG.markerCount,
        sphereSeg: mobile ? 64 : 128,
        cloudSeg: mobile ? 40 : 64,
      };

      // The brief uses raw sRGB bytes as shader colours, not three's linearised Color.
      const hexToVec3 = (hex: string) =>
        new THREE.Vector3(
          parseInt(hex.slice(1, 3), 16) / 255,
          parseInt(hex.slice(3, 5), 16) / 255,
          parseInt(hex.slice(5, 7), 16) / 255,
        );

      /* ---------- renderer / scene / camera ---------- */
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
      const dprMax = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.75);
      // Start modest and climb only if frames are fast (below): cheaper first paint on every device.
      let dpr = Math.min(dprMax, mobile ? 0.9 : 1);
      renderer.setPixelRatio(dpr);
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x000000);
      const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 200);
      camera.position.set(0, 0, 8);
      scene.add(camera);

      scene.add(new THREE.AmbientLight(0xffffff, 1.8));
      const sun = new THREE.DirectionalLight(0xffffff, 0.8);
      sun.position.set(0, 10, 2);
      scene.add(sun);

      const worldGroup = new THREE.Group();
      scene.add(worldGroup);
      const P0 = POSES[poseRef.current];
      worldGroup.position.set(P0.x[0].v, P0.y[0].v, 0);
      worldGroup.scale.setScalar(P0.s[0].v);
      const planetGroup = new THREE.Group();
      planetGroup.rotation.z = CONFIG.tilt;
      worldGroup.add(planetGroup);
      const cloudGroup = new THREE.Group();
      cloudGroup.rotation.z = CONFIG.tilt;
      cloudGroup.visible = false;
      worldGroup.add(cloudGroup);

      const res = new THREE.Vector2();
      const syncRes = () => {
        renderer.getDrawingBufferSize(res);
      };
      syncRes();

      /* ---------- final composite (bg + corner flame + bloom) ---------- */
      const blackTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
      blackTex.needsUpdate = true;
      const finalShader = {
        uniforms: {
          iTime: { value: 0 },
          tDiffuse: { value: null as unknown },
          haloTexture: { value: blackTex },
          uBg: { value: hexToVec3(CONFIG.bgColor) },
          uFlameA: { value: hexToVec3(CONFIG.flameColor) },
          uFlameB: { value: hexToVec3(CONFIG.flameColor2) },
          uFlameAmt: { value: CONFIG.flameAmt },
        },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position, 1.0); }`,
        fragmentShader: /* glsl */ `
          uniform float iTime; uniform sampler2D tDiffuse; uniform sampler2D haloTexture;
          uniform vec3 uBg; uniform vec3 uFlameA; uniform vec3 uFlameB; uniform float uFlameAmt;
          varying vec2 vUv;
          vec3 warp3d(vec3 pos, float t){ float curv=.8,a=1.9,b=0.7; pos*=2.;
            pos.x+=curv*sin(t+a*pos.y)+t*b; pos.y+=curv*cos(t+a*pos.x);
            pos.y+=curv*sin(t+a*pos.z)+t*b; pos.z+=curv*cos(t+a*pos.y);
            pos.z+=curv*sin(t+a*pos.x)+t*b; pos.x+=curv*cos(t+a*pos.z);
            return 0.5+0.5*cos(pos.xyz+vec3(1,2,4)); }
          void main(){
            vec2 uv = 2.*vUv - 1.;
            vec3 w = pow(warp3d(vec3(uv.x, sin(uv.y), uv.y), iTime*1.5), vec3(1.5));
            vec3 flame = 1.5*uFlameA*w.x; flame*=w.y; flame += uFlameB*w.z;
            flame *= smoothstep(0.25, 1., abs(uv.y));
            float md = smoothstep(-0.7, 1., -uv.y*uv.x); flame *= md*md;
            vec3 bg = uBg * (1.0 - 0.4 * length(uv));
            vec3 halo = texture2D(haloTexture, vUv).xyz;
            gl_FragColor = vec4(bg + flame*uFlameAmt + texture2D(tDiffuse, vUv).xyz * 0.7 + halo, 1.);
          }`,
      };

      const composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2), 0.22, 0.2, 0);
      bloom.enabled = !mobile; // bloom is the costliest pass; phones skip it
      composer.addPass(bloom);
      const finalPass = new ShaderPass(finalShader as ConstructorParameters<typeof ShaderPass>[0]);
      composer.addPass(finalPass);
      composer.setPixelRatio(dpr);
      composer.setSize(window.innerWidth, window.innerHeight);

      /* ---------- atmosphere halo ---------- */
      const glowMat = new THREE.ShaderMaterial({
        uniforms: { uGlow: { value: hexToVec3(CONFIG.glowColor) }, uIntensity: { value: CONFIG.glowIntensity } },
        vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
        fragmentShader: `
          uniform vec3 uGlow; uniform float uIntensity; varying vec2 vUv;
          void main(){
            float d = length(vUv - 0.5) * 2.0;
            float a = pow(clamp(1.0 - d, 0.0, 1.0), 2.2);
            gl_FragColor = vec4(uGlow * a * uIntensity, a);
          }`,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const glowMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), glowMat);
      glowMesh.scale.setScalar(CONFIG.planetRadius * 2.3);
      worldGroup.add(glowMesh);

      /* ---------- ambient motes ---------- */
      const moteGeo = new THREE.BufferGeometry();
      const mp = new Float32Array(COUNTS.motes * 3);
      const ms = new Float32Array(COUNTS.motes);
      const mseed = new Float32Array(COUNTS.motes);
      for (let i = 0; i < COUNTS.motes; i++) {
        mp[i * 3] = Math.random() * 2 - 1;
        mp[i * 3 + 1] = Math.random() * 2 - 1;
        mp[i * 3 + 2] = Math.random() * 2 - 1;
        ms[i] = CONFIG.atmoSize * (0.4 + Math.random());
        mseed[i] = Math.random() * 100;
      }
      moteGeo.setAttribute("position", new THREE.BufferAttribute(mp, 3));
      moteGeo.setAttribute("size", new THREE.BufferAttribute(ms, 1));
      moteGeo.setAttribute("seed", new THREE.BufferAttribute(mseed, 1));
      const moteMat = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uRes: { value: res }, uColor: { value: hexToVec3(CONFIG.atmoColor) } },
        vertexShader: `
          attribute float size; attribute float seed; uniform float uTime; uniform vec2 uRes;
          varying float vA;
          vec3 warp(vec3 p, float t){ float c=0.9,a=1.9,b=0.02,s=0.05; p*=2.;
            p.x+=c*sin(s*t+a*p.y)+t*b; p.y+=c*cos(s*t+a*p.x); p.y+=c*sin(s*t+a*p.z)+t*b;
            p.z+=c*cos(s*t+a*p.y); p.z+=c*sin(s*t+a*p.x)+t*b; p.x+=c*cos(s*t+a*p.z);
            return cos(p+vec3(1,2,4)); }
          void main(){
            vec3 v = position*4.0 + warp(position, uTime)*1.2;
            vec4 mv = modelViewMatrix * vec4(v, 1.0);
            float r = length(v); float farF = 1.0 - smoothstep(5.0, 6.5, r); float nearF = smoothstep(0.0, 0.5, -mv.z);
            vA = farF * nearF;
            gl_PointSize = size * uRes.y / 900.0 / -mv.z; gl_PointSize = max(gl_PointSize, 1.0);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform vec3 uColor; varying float vA;
          void main(){ vec2 p = gl_PointCoord - 0.5; float l = length(p); if (l > 0.5) discard;
            float tex = smoothstep(0.5, 0.0, l); gl_FragColor = vec4(uColor * tex, tex * vA * 0.55); }`,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
      });
      const motes = new THREE.Points(moteGeo, moteMat);
      motes.frustumCulled = false;
      scene.add(motes);

      /* ---------- starfield ---------- */
      const starGeo = new THREE.BufferGeometry();
      const sp = new Float32Array(COUNTS.stars * 3);
      const sseed = new Float32Array(COUNTS.stars);
      const sbright = new Float32Array(COUNTS.stars);
      for (let i = 0; i < COUNTS.stars; i++) {
        const u = Math.random() * 2 - 1;
        const th = Math.random() * Math.PI * 2;
        const r = Math.sqrt(1 - u * u);
        sp[i * 3] = 90 * r * Math.cos(th);
        sp[i * 3 + 1] = 90 * u;
        sp[i * 3 + 2] = 90 * r * Math.sin(th);
        sseed[i] = Math.random() * 100;
        sbright[i] = 0.35 + Math.random() * 0.65;
      }
      starGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
      starGeo.setAttribute("seed", new THREE.BufferAttribute(sseed, 1));
      starGeo.setAttribute("bright", new THREE.BufferAttribute(sbright, 1));
      const starMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 }, uSize: { value: CONFIG.starSize }, uFlicker: { value: CONFIG.starFlicker },
          uColor: { value: hexToVec3(CONFIG.starColor) }, uRes: { value: res },
        },
        vertexShader: `
          attribute float seed; attribute float bright;
          uniform float uTime; uniform float uSize; uniform float uFlicker; uniform vec2 uRes;
          varying float vTw;
          void main(){
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            float tw = 0.6 + 0.4 * sin(uTime * uFlicker + seed);
            vTw = bright * tw;
            gl_PointSize = max(uSize * uRes.y / 900.0 * (90.0 / max(-mv.z, 1.0)), 1.0);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform vec3 uColor; varying float vTw;
          void main(){
            vec2 p = gl_PointCoord - 0.5; float l = length(p); if (l > 0.5) discard;
            float core = smoothstep(0.5, 0.0, l);
            gl_FragColor = vec4(uColor, core * vTw);
          }`,
        transparent: true,
        depthWrite: false,
        depthTest: true,
        blending: THREE.AdditiveBlending,
      });
      const stars = new THREE.Points(starGeo, starMat);
      stars.frustumCulled = false;
      scene.add(stars);

      /* ---------- time + entrance state ---------- */
      const planetTime = { value: 0 };
      const cloudTime = { value: 0 };
      const markerTime = { value: 0 };
      const dimU = { value: 1 };
      let planetReady = false;
      let entryT = 0;
      const ENTRY_DUR = 1.5;
      const ENTRY_START_Y = -6.5;
      let planetMesh: InstanceType<typeof THREE.Mesh> | null = null;
      let nightUniform: { value: InstanceType<typeof THREE.Texture> } | null = null;
      // Rotation that puts India (about 78°E) facing the camera while the first story section is on screen.
      const SPHERE_INIT_ROTATION = 3.6;
      let initRot = CONFIG.initRotation;
      canvas.style.opacity = "0";
      canvas.style.transition = "opacity 0.5s ease";

      /* ---------- loading helpers (local first, then remote) ---------- */
      const gltfLoader = gltfLibs ? new gltfLibs[0].GLTFLoader() : null;
      const draco = gltfLibs ? new gltfLibs[1].DRACOLoader() : null;
      if (gltfLoader && draco) {
        draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.5/");
        gltfLoader.setDRACOLoader(draco);
      }

      const loadGLTF = (urls: string[]) =>
        new Promise<{ scene: InstanceType<typeof THREE.Group> }>((resolve, reject) => {
          const tryAt = (i: number) => {
            if (!gltfLoader || i >= urls.length) return reject(new Error("gltf unavailable"));
            gltfLoader.load(urls[i], resolve, undefined, () => tryAt(i + 1));
          };
          tryAt(0);
        });
      const loadTexture = (urls: string[]) =>
        new Promise<InstanceType<typeof THREE.Texture>>((resolve, reject) => {
          const loader = new THREE.TextureLoader();
          const tryAt = (i: number) => {
            if (i >= urls.length) return reject(new Error("texture unavailable"));
            loader.load(urls[i], resolve, undefined, () => tryAt(i + 1));
          };
          tryAt(0);
        });
      const firstMesh = (root: InstanceType<typeof THREE.Object3D>) => {
        let found: InstanceType<typeof THREE.Mesh> | null = null;
        root.traverse((o) => {
          if (!found && (o as InstanceType<typeof THREE.Mesh>).isMesh) found = o as InstanceType<typeof THREE.Mesh>;
        });
        return found as InstanceType<typeof THREE.Mesh> | null;
      };

      /* ---------- procedural stand-in if the assets cannot be loaded ---------- */
      const makeProcedural = () => {
        const W = 1024;
        const H = 512;
        const day = document.createElement("canvas");
        day.width = W;
        day.height = H;
        const night = document.createElement("canvas");
        night.width = W;
        night.height = H;
        const d = day.getContext("2d")!;
        const n = night.getContext("2d")!;
        d.fillStyle = "#0b3f86";
        d.fillRect(0, 0, W, H);
        n.fillStyle = "#000";
        n.fillRect(0, 0, W, H);
        let seed = 7;
        const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
        for (let i = 0; i < 46; i++) {
          const cx = rnd() * W;
          const cy = H * (0.18 + rnd() * 0.64);
          const rx = 30 + rnd() * 90;
          const ry = 20 + rnd() * 50;
          const tone = rnd() > 0.5 ? "#2f7d4a" : "#8a7a4a";
          for (const off of [-W, 0, W]) {
            d.fillStyle = tone;
            d.beginPath();
            d.ellipse(cx + off, cy, rx, ry, rnd() * 3, 0, Math.PI * 2);
            d.fill();
          }
          for (let k = 0; k < 14; k++) {
            n.fillStyle = "#ffd98a";
            n.fillRect(cx + (rnd() - 0.5) * rx * 1.4, cy + (rnd() - 0.5) * ry * 1.4, 2, 2);
          }
        }
        const dayTex = new THREE.CanvasTexture(day);
        dayTex.colorSpace = THREE.SRGBColorSpace;
        const nightTex = new THREE.CanvasTexture(night);
        nightTex.colorSpace = THREE.SRGBColorSpace;
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(1, 96, 96),
          new THREE.MeshStandardMaterial({ map: dayTex }),
        );
        const cl = document.createElement("canvas");
        cl.width = 512;
        cl.height = 256;
        const c = cl.getContext("2d")!;
        for (let i = 0; i < 45; i++) {
          const x = rnd() * 512;
          const y = rnd() * 256;
          const g = c.createRadialGradient(x, y, 0, x, y, 30 + rnd() * 40);
          g.addColorStop(0, "rgba(255,255,255,0.6)");
          g.addColorStop(1, "rgba(255,255,255,0)");
          c.fillStyle = g;
          c.fillRect(x - 80, y - 80, 160, 160);
        }
        const cloudTex = new THREE.CanvasTexture(cl);
        return { mesh, nightTex, cloudTex };
      };

      /* ---------- planet material ---------- */
      const buildPlanet = (mesh: InstanceType<typeof THREE.Mesh>, nightTex: InstanceType<typeof THREE.Texture>) => {
        mesh.geometry.computeBoundingSphere();
        const rad = mesh.geometry.boundingSphere?.radius || 1;
        mesh.scale.setScalar(CONFIG.planetRadius / rad);
        const mat = (mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>).clone();
        mat.metalness = 0;
        mat.roughness = 1;
        mat.envMapIntensity = 0;
        const uniforms = {
          time: planetTime,
          noiseScale: { value: 30 },
          speedX: { value: 1.5 },
          speedY: { value: 2.0 },
          speedZ: { value: 2.5 },
          rimColor: { value: hexToVec3(CONFIG.rimColor) },
          rimPower: { value: CONFIG.rimPower },
          nightBlendTexture: { value: nightTex },
          nightLights: { value: CONFIG.nightLights },
          terrainDepth: { value: CONFIG.terrainDepth },
          terrainShade: { value: CONFIG.terrainShade },
          oceanGlint: { value: CONFIG.oceanGlint },
          oceanDeep: { value: CONFIG.oceanDeep },
          oceanFlow: { value: CONFIG.oceanFlow },
          oceanFlowSpeed: { value: CONFIG.oceanFlowSpeed },
          oceanFlowScale: { value: CONFIG.oceanFlowScale },
          uDim: dimU,
        };
        nightUniform = uniforms.nightBlendTexture;
        mat.onBeforeCompile = (shader) => {
          Object.assign(shader.uniforms, uniforms);
          shader.vertexShader =
            "varying vec2 vCustomUv;\n" +
            shader.vertexShader.replace(/void main\(\s*\)\s*\{/, "void main(){\n vCustomUv = uv;");
          shader.fragmentShader =
            `varying vec2 vCustomUv;
uniform float time; uniform float noiseScale; uniform float speedX; uniform float speedY; uniform float speedZ;
uniform vec3 rimColor; uniform float rimPower; uniform sampler2D nightBlendTexture; uniform float nightLights;
uniform float terrainDepth; uniform float terrainShade; uniform float oceanGlint; uniform float oceanDeep;
uniform float oceanFlow; uniform float oceanFlowSpeed; uniform float oceanFlowScale; uniform float uDim;
${SNOISE}
` + shader.fragmentShader.replace("#include <dithering_fragment>", PLANET_FRAG);
        };
        mesh.material = mat;
        planetGroup.add(mesh);
        planetMesh = mesh;
      };

      /* ---------- cloud shells ---------- */
      const cloudMeshes: { mesh: InstanceType<typeof THREE.Mesh>; spin: number }[] = [];
      const buildClouds = (tex: InstanceType<typeof THREE.Texture>) => {
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(5, 5);
        const layers = [
          { h: CONFIG.cloud1Height, o: CONFIG.cloud1Opacity, s: CONFIG.cloud1Spin, ry: 0.0, phase: 0.0 },
          { h: CONFIG.cloud2Height, o: CONFIG.cloud2Opacity, s: CONFIG.cloud2Spin, ry: 2.2, phase: 13.0 },
          { h: CONFIG.cloud3Height, o: CONFIG.cloud3Opacity, s: CONFIG.cloud3Spin, ry: 4.3, phase: 27.0 },
        ];
        layers.forEach((l) => {
          const geo = new THREE.SphereGeometry(CONFIG.planetRadius * l.h, COUNTS.cloudSeg, COUNTS.cloudSeg);
          const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false });
          const u = {
            uTime: cloudTime, noiseScale: { value: 20 }, uSpeedX: { value: 1 }, uSpeedY: { value: 2 },
            uSpeedZ: { value: 2 }, uOpacity: { value: l.o }, uPhase: { value: l.phase }, uDim: dimU,
          };
          mat.onBeforeCompile = (shader) => {
            Object.assign(shader.uniforms, u);
            shader.vertexShader =
              "varying vec2 vCloudUv;\n" +
              shader.vertexShader.replace(/void main\(\s*\)\s*\{/, "void main(){\n vCloudUv = uv;");
            shader.fragmentShader =
              `varying vec2 vCloudUv;
uniform float uTime; uniform float noiseScale; uniform float uSpeedX; uniform float uSpeedY; uniform float uSpeedZ;
uniform float uOpacity; uniform float uPhase; uniform float uDim;
${SNOISE}
` + shader.fragmentShader.replace("#include <dithering_fragment>", CLOUD_FRAG);
          };
          const mesh = new THREE.Mesh(geo, mat);
          mesh.rotation.y = l.ry;
          mesh.renderOrder = 2;
          cloudGroup.add(mesh);
          cloudMeshes.push({ mesh, spin: l.s });
        });
        cloudGroup.visible = true;
      };

      /* ---------- golden radar-ping markers on land ---------- */
      const buildMarkers = (mesh: InstanceType<typeof THREE.Mesh>) => {
        try {
          const map = (mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>).map;
          const img = map?.image as CanvasImageSource & { width: number; height: number };
          if (!img) return;
          const cv = document.createElement("canvas");
          cv.width = img.width;
          cv.height = img.height;
          const ctx = cv.getContext("2d", { willReadFrequently: true })!;
          ctx.drawImage(img, 0, 0);
          const data = ctx.getImageData(0, 0, cv.width, cv.height).data;

          const geo = mesh.geometry;
          const pos = geo.getAttribute("position");
          const uv = geo.getAttribute("uv");
          const index = geo.index;
          const triCount = index ? index.count / 3 : pos.count / 3;
          const vi = (t: number, k: number) => (index ? index.getX(t * 3 + k) : t * 3 + k);
          const a = new THREE.Vector3();
          const b = new THREE.Vector3();
          const c = new THREE.Vector3();
          const cum = new Float32Array(triCount);
          let total = 0;
          for (let t = 0; t < triCount; t++) {
            a.fromBufferAttribute(pos, vi(t, 0));
            b.fromBufferAttribute(pos, vi(t, 1));
            c.fromBufferAttribute(pos, vi(t, 2));
            total += b.clone().sub(a).cross(c.clone().sub(a)).length() / 2;
            cum[t] = total;
          }
          const pick = (x: number) => {
            let lo = 0;
            let hi = triCount - 1;
            while (lo < hi) {
              const mid = (lo + hi) >> 1;
              if (cum[mid] < x) lo = mid + 1;
              else hi = mid;
            }
            return lo;
          };
          const pts: number[] = [];
          const seeds: number[] = [];
          let guard = 0;
          while (pts.length / 3 < COUNTS.markers && guard++ < 20000) {
            const t = pick(Math.random() * total);
            let r1 = Math.random();
            let r2 = Math.random();
            if (r1 + r2 > 1) {
              r1 = 1 - r1;
              r2 = 1 - r2;
            }
            const w0 = 1 - r1 - r2;
            a.fromBufferAttribute(pos, vi(t, 0));
            b.fromBufferAttribute(pos, vi(t, 1));
            c.fromBufferAttribute(pos, vi(t, 2));
            const u = uv.getX(vi(t, 0)) * w0 + uv.getX(vi(t, 1)) * r1 + uv.getX(vi(t, 2)) * r2;
            const v = uv.getY(vi(t, 0)) * w0 + uv.getY(vi(t, 1)) * r1 + uv.getY(vi(t, 2)) * r2;
            const px = clamp(Math.floor((u - Math.floor(u)) * cv.width), 0, cv.width - 1);
            const py = clamp(Math.floor((1 - (v - Math.floor(v))) * cv.height), 0, cv.height - 1);
            const o = (py * cv.width + px) * 4;
            const cr = data[o];
            const cg = data[o + 1];
            const cb = data[o + 2];
            if (cb > cr + 6 && cb > cg + 6) continue; // ocean
            const p = a.multiplyScalar(w0).add(b.multiplyScalar(r1)).add(c.multiplyScalar(r2)).multiplyScalar(1.012);
            pts.push(p.x, p.y, p.z);
            seeds.push(Math.random());
          }
          if (!pts.length) return;
          const g = new THREE.BufferGeometry();
          g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pts), 3));
          g.setAttribute("seed", new THREE.BufferAttribute(new Float32Array(seeds), 1));
          const m = new THREE.ShaderMaterial({
            uniforms: {
              uTime: markerTime, uColor: { value: hexToVec3(CONFIG.markerColor) },
              uSize: { value: CONFIG.markerSize }, uSpeed: { value: CONFIG.markerSpeed }, uRes: { value: res },
            },
            vertexShader: `
              attribute float seed; uniform float uSize; uniform vec2 uRes;
              varying float vSeed; varying float vFade;
              void main(){
                vSeed = seed;
                vec4 mv = modelViewMatrix * vec4(position, 1.0);
                vec3 vn = normalize(normalMatrix * normalize(position));
                vec3 vd = normalize(-mv.xyz);
                vFade = smoothstep(0.15, 0.5, dot(vn, vd));
                gl_PointSize = max(uSize * uRes.y / 900.0 * (7.0 / max(-mv.z, 1.0)), 2.0);
                gl_Position = projectionMatrix * mv;
              }`,
            fragmentShader: `
              uniform vec3 uColor; uniform float uTime; uniform float uSpeed;
              varying float vSeed; varying float vFade;
              void main(){
                if (vFade <= 0.001) discard;
                vec2 p = gl_PointCoord - 0.5;
                float d = length(p) * 2.0;
                if (d > 1.0) discard;
                float core = smoothstep(0.30, 0.0, d) * 1.2;
                float ph = fract(uTime * uSpeed + vSeed);
                float ring = smoothstep(0.07, 0.0, abs(d - ph)) * (1.0 - ph);
                gl_FragColor = vec4(uColor, clamp(core + ring, 0.0, 1.0) * vFade);
              }`,
            transparent: true,
            depthTest: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          });
          const points = new THREE.Points(g, m);
          points.frustumCulled = false;
          mesh.add(points);
        } catch {
          /* markers are decoration; ignore any failure */
        }
      };

      /* ---------- kick off asset loading ---------- */
      (async () => {
        let done = false;
        if (USE_ORIGINAL_GLB) {
          try {
            const [planet, lights, cloudTex] = await Promise.all([
              loadGLTF(ASSETS.planet),
              loadGLTF(ASSETS.lights),
              loadTexture(ASSETS.clouds),
            ]);
            if (disposed) return;
            const pm = firstMesh(planet.scene);
            const lm = firstMesh(lights.scene);
            const nightTex = (lm?.material as InstanceType<typeof THREE.MeshStandardMaterial> | undefined)?.map;
            if (!pm || !nightTex) throw new Error("bad planet assets");
            buildPlanet(pm, nightTex);
            buildClouds(cloudTex);
            buildMarkers(pm);
            done = true;
          } catch {
            /* fall through to the bundled textures */
          }
        }
        if (!done) {
          try {
            const [dayTex, nightTex, cloudTex] = await Promise.all([
              loadTexture([TEXTURES.day.lo]),
              loadTexture([TEXTURES.night.lo]),
              loadTexture([TEXTURES.clouds.lo]),
            ]);
            if (disposed) return;
            dayTex.colorSpace = THREE.SRGBColorSpace;
            nightTex.colorSpace = THREE.SRGBColorSpace;
            dayTex.anisotropy = 4;
            const mesh = new THREE.Mesh(
              new THREE.SphereGeometry(1, COUNTS.sphereSeg, COUNTS.sphereSeg),
              new THREE.MeshStandardMaterial({ map: dayTex }),
            );
            initRot = SPHERE_INIT_ROTATION;
            buildPlanet(mesh, nightTex);
            buildClouds(cloudTex);
            buildMarkers(mesh);
            done = true;
          } catch {
            /* fall through to the procedural planet */
          }
        }
        if (!done) {
          if (disposed) return;
          const { mesh, nightTex, cloudTex } = makeProcedural();
          initRot = SPHERE_INIT_ROTATION;
          buildPlanet(mesh, nightTex);
          buildClouds(cloudTex);
          buildMarkers(mesh);
        }
        planetReady = true;
        canvas.style.opacity = "1";

        // The planet is already on screen with the small textures; quietly swap in the sharper ones.
        const pmesh = planetMesh as InstanceType<typeof THREE.Mesh> | null;
        const nu = nightUniform as { value: InstanceType<typeof THREE.Texture> } | null;
        if (!mobile && pmesh && !USE_ORIGINAL_GLB) {
          void (async () => {
            try {
              const [d, n, c] = await Promise.all([
                loadTexture([TEXTURES.day.hi]),
                loadTexture([TEXTURES.night.hi]),
                loadTexture([TEXTURES.clouds.hi]),
              ]);
              if (disposed) {
                d.dispose();
                n.dispose();
                c.dispose();
                return;
              }
              d.colorSpace = THREE.SRGBColorSpace;
              n.colorSpace = THREE.SRGBColorSpace;
              d.anisotropy = 4;
              const pm = pmesh.material as InstanceType<typeof THREE.MeshStandardMaterial>;
              pm.map?.dispose();
              pm.map = d;
              if (nu) {
                nu.value.dispose();
                nu.value = n;
              }
              c.wrapS = c.wrapT = THREE.RepeatWrapping;
              c.repeat.set(5, 5);
              cloudMeshes.forEach((cm) => {
                const m = cm.mesh.material as InstanceType<typeof THREE.MeshStandardMaterial>;
                m.map?.dispose();
                m.map = c;
              });
            } catch {
              /* the small textures are fine */
            }
          })();
        }
      })();

      /* ---------- scroll + resize ---------- */
      let curP = 0;
      const Pi = POSES[poseRef.current];
      let curX = Pi.x[0].v;
      let curY = Pi.y[0].v;
      let curS = Pi.s[0].v;
      let px = 0;
      let py = 0;
      const onPointer = (e: PointerEvent) => {
        px = (e.clientX / window.innerWidth - 0.5) * 2;
        py = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });
      let spinPhase = 0;

      const onResize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        composer.setPixelRatio(dpr);
        composer.setSize(w, h);
        bloom.setSize(w / 2, h / 2);
        syncRes();
      };
      window.addEventListener("resize", onResize);

      /* ---------- loop ---------- */
      let raf = 0;
      let last = performance.now();
      // Adaptive pixel ratio: measure real frame cost and trade sharpness for smoothness.
      let frameAcc = 0;
      let frameCount = 0;
      const minDpr = 0.6;
      const applyDpr = (next: number) => {
        dpr = next;
        renderer.setPixelRatio(dpr);
        composer.setPixelRatio(dpr);
        composer.setSize(window.innerWidth, window.innerHeight);
        syncRes();
      };
      const minFrameMs = mobile ? 1000 / 30 - 2 : 1000 / 45 - 2;
      let lastRender = 0;
      let prevRender = performance.now();
      let raised = false;
      const onVisibility = () => {
        last = performance.now();
      };
      document.addEventListener("visibilitychange", onVisibility);

      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        if (document.hidden) return;
        if (minFrameMs && now - lastRender < minFrameMs) return;
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        lastRender = now;
        const interval = now - prevRender;
        prevRender = now;

        planetTime.value += dt / 12;
        cloudTime.value += dt / 20;
        starMat.uniforms.uTime.value += dt;
        markerTime.value += dt;
        moteMat.uniforms.uTime.value = (now / 1000) * CONFIG.atmoSpeed * 8;
        finalPass.uniforms.iTime.value = (now / 1000) * CONFIG.atmoSpeed * 8;
        motes.position.copy(camera.position);

        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pTarget = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
        curP += (pTarget - curP) * Math.min(1, dt * 4.5);
        const sideScale = clamp(window.innerWidth / 1200, 0.5, 1);
        const k = Math.min(1, dt * 3.2);
        const PP = POSES[poseRef.current] ?? POSES.home;
        curX += (sample(PP.x, curP) * sideScale - curX) * k;
        curY += (sample(PP.y, curP) + (mobile ? 0.25 : 0) - curY) * k;
        curS += (sample(PP.s, curP) - curS) * k;

        let entryY = 0;
        if (planetReady) {
          entryT = Math.min(ENTRY_DUR, entryT + dt);
          const t = entryT / ENTRY_DUR;
          entryY = ENTRY_START_Y * (1 - (1 - Math.pow(1 - t, 3)));
        } else {
          entryY = ENTRY_START_Y;
        }
        dimU.value += ((POSE_DIM[poseRef.current] ?? 1) - dimU.value) * k;
        worldGroup.position.set(curX + px * 0.18, curY + entryY - py * 0.1, 0);
        worldGroup.scale.setScalar(curS * (1 + Math.sin(now / 1000 * 0.9) * 0.012));

        spinPhase += dt * CONFIG.spin;
        planetGroup.rotation.y = initRot + spinPhase + curP * Math.PI * 1.6;
        cloudMeshes.forEach((c) => {
          c.mesh.rotation.y += dt * c.spin;
        });
        glowMesh.quaternion.copy(camera.quaternion);
        glowMat.uniforms.uIntensity.value = CONFIG.glowIntensity * (1 + Math.sin(now / 1000 * 0.9) * 0.08);

        composer.render();

        if (interval < 250) frameAcc += interval;
        if (++frameCount >= 30) {
          const avg = frameAcc / frameCount;
          const target = mobile ? 33.3 : 22.2;
          if (avg > target * 1.35 && dpr > minDpr) {
            applyDpr(Math.max(minDpr, dpr - 0.25));
            raised = true; // once it has had to drop, never climb back up (avoids flip-flopping)
          } else if (!raised && avg < target * 1.1 && dpr < dprMax) {
            applyDpr(Math.min(dprMax, dpr + 0.25));
          }
          frameAcc = 0;
          frameCount = 0;
        }
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", onVisibility);
        scene.traverse((o) => {
          const m = o as InstanceType<typeof THREE.Mesh>;
          if (m.geometry) m.geometry.dispose();
          const mat = m.material as InstanceType<typeof THREE.Material> | InstanceType<typeof THREE.Material>[] | undefined;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat?.dispose();
        });
        composer.dispose();
        draco?.dispose();
        renderer.dispose();
        void planetMesh;
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 block h-screen w-screen"
    />
  );
}
