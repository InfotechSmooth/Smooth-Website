"use client";

import { createDataSphere } from "./DataSphere";
import { useEffect, useRef } from "react";

/**
 * Full-viewport WebGL scene that sits behind the whole site: the Living Data Sphere
 * (see DataSphere.ts), a soft atmosphere halo, ambient motes and a starfield, finished
 * with a bloom + corner-glow composite. The sphere is driven by scroll: it enters large
 * and low, then swings left and right between sections (STOPS_* keyframes and per-page POSES).
 */
const CONFIG = {
  rimColor: "#f5e4c5", rimPower: 2.4, nightLights: 16, terrainDepth: 0.16, terrainShade: 0.9,
  oceanGlint: 0.55, oceanDeep: 0, oceanFlow: 3, oceanFlowSpeed: 0.8, oceanFlowScale: 2.1,
  glowColor: "#c5a572", glowIntensity: 0.15, planetRadius: 1.95, spin: 0.03, initRotation: 0.32,
  tilt: 0.37, autoRotate: 0,
  cloud1Height: 1.005, cloud1Opacity: 0.7, cloud1Spin: 0.06,
  cloud2Height: 1.03, cloud2Opacity: 0.5, cloud2Spin: 0.14,
  cloud3Height: 1.075, cloud3Opacity: 0.5, cloud3Spin: 0.1,
  bgColor: "#080e19", flameColor: "#80603d", flameColor2: "#e4cfa4", flameAmt: 0.12,
  atmoColor: "#e4cfa4", atmoCount: 320, atmoSize: 22, atmoSpeed: 0.8,
  starColor: "#cfe0ff", starCount: 1400, starSize: 1.6, starFlicker: 1,
  markerColor: "#e4cfa4", markerCount: 60, markerSize: 16, markerSpeed: 0.5,
};

type Stop = { p: number; v: number };
const STOPS_X: Stop[] = [{ p: 0, v: 2.65 }, { p: 0.32, v: -3.1 }, { p: 0.64, v: 3.2 }, { p: 1, v: 0 }];
const STOPS_Y: Stop[] = [{ p: 0, v: 0.38 }, { p: 0.32, v: 0.55 }, { p: 0.64, v: 0.45 }, { p: 1, v: 0.15 }];
const STOPS_S: Stop[] = [{ p: 0, v: 1.24 }, { p: 0.32, v: 1.0 }, { p: 0.64, v: 0.92 }, { p: 1, v: 1.12 }];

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
const POSE_DIM: Record<string, number> = { home: 1, horizon: 0.85, left: 0.9, right: 0.9 };
export type EarthPose = "home" | "horizon" | "left" | "right";
const POSES: Record<EarthPose, { x: Stop[]; y: Stop[]; s: Stop[] }> = {
  home: { x: STOPS_X, y: STOPS_Y, s: STOPS_S },
  horizon: pose3([0, 0.4], [-0.65, -0.9], [0.65, 0.55]),
  right: pose3([3.7, 2.6], [0.1, -1.9], [0.72, 0.62]),
  left: pose3([-3.7, -2.6], [0.1, -1.9], [0.72, 0.62]),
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
      const dprMax = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5);
      // Start modest and climb only if frames are fast (below): cheaper first paint on every device.
      let dpr = dprMax;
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
      worldGroup.scale.setScalar(Math.min(0.72, P0.s[0].v));
      const planetGroup = new THREE.Group();
      planetGroup.rotation.z = CONFIG.tilt;
      worldGroup.add(planetGroup);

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
            gl_FragColor = vec4(bg + flame*uFlameAmt + texture2D(tDiffuse, vUv).xyz * 0.95 + halo, 1.);
          }`,
      };

      const composer = new EffectComposer(renderer);
      composer.renderTarget1.samples = 2;
      composer.renderTarget2.samples = 2;
      composer.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2), 0.32, 0.5, 0.2);
      bloom.enabled = false; // bloom is the costliest pass; phones skip it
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
      const dimU = { value: 1 };
      let planetReady = false;
      let entryT = 0;
      const ENTRY_DUR = 1.5;
      const ENTRY_START_Y = 0;
      // Rotation that puts India (about 78°E) facing the camera while the first story section is on screen.
      const initRot = 0.6;
      canvas.style.opacity = "0";
      canvas.style.transition = "opacity 0.5s ease";

      /* ---------- Living Data Sphere ---------- */
      const sphere = createDataSphere(THREE, { mobile, radius: CONFIG.planetRadius, dim: dimU });
      planetGroup.add(sphere.group);
      planetReady = true;
      requestAnimationFrame(() => {
        canvas.style.opacity = "1";
      });

      /* ---------- scroll + resize ---------- */
      let curP = 0;
      const Pi = POSES[poseRef.current];
      let curX = Pi.x[0].v;
      let curY = Pi.y[0].v;
      let curS = Math.min(0.72, Pi.s[0].v);
      let px = 0;
      let py = 0;
      const onPointer = (e: PointerEvent) => {
        px = (e.clientX / window.innerWidth - 0.5) * 2;
        py = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });
      const raycaster = new THREE.Raycaster();
      const hitSphere = new THREE.Sphere();
      const onClick = (e: MouseEvent) => {
        if (!worldGroup.visible || (e.target instanceof Element && e.target.closest("a,button,input,textarea,select,label"))) return;
        raycaster.setFromCamera(new THREE.Vector2(e.clientX / window.innerWidth * 2 - 1, 1 - e.clientY / window.innerHeight * 2), camera);
        worldGroup.getWorldPosition(hitSphere.center);
        hitSphere.radius = CONFIG.planetRadius * worldGroup.scale.x;
        if (raycaster.ray.intersectsSphere(hitSphere)) sphere.scatter();
      };
      window.addEventListener("click", onClick);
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
      const minDpr = Math.min(dprMax, 1);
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

        starMat.uniforms.uTime.value += dt;
        moteMat.uniforms.uTime.value = (now / 1000) * CONFIG.atmoSpeed * 8;
        finalPass.uniforms.iTime.value = (now / 1000) * CONFIG.atmoSpeed * 8;
        motes.position.copy(camera.position);

        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pTarget = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
        curP += (pTarget - curP) * Math.min(1, dt * 4.5);
        const sideScale = clamp(window.innerWidth / 1200, 0.5, 1);
        const stage = poseRef.current === "home" ? document.querySelector(".prestige-stage")?.getBoundingClientRect() : undefined;
        const halfH = 8 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const halfW = halfH * camera.aspect;
        const fit = stage ? Math.min(stage.width / window.innerWidth * halfW, stage.height / window.innerHeight * halfH, halfH * 0.72) / 2.25 : 0.72;
        const isHome = poseRef.current === "home";
        // Blend out of the hero framing before its stage leaves the viewport.
        const heroWeight = isHome && stage ? clamp(1 - window.scrollY / Math.max(1, stage.height * 0.65), 0, 1) : 0;
        const k = Math.min(1, dt * 3.2);
        const PP = POSES[poseRef.current] ?? POSES.home;
        let targetX = sample(PP.x, curP) * sideScale;
        let targetY = sample(PP.y, curP);
        let targetS = Math.min(0.72, sample(PP.s, curP));
        if (isHome) {
          targetS = Math.min(targetS, halfH * 0.58 / 2.25, halfW * 0.58 / 2.25);
          targetX = clamp(targetX, -halfW * 0.55, halfW * 0.55);
          if (stage) {
            targetX += (((stage.left + stage.width / 2) / window.innerWidth * 2 - 1) * halfW - targetX) * heroWeight;
            targetY += ((1 - (stage.top + stage.height / 2) / window.innerHeight * 2) * halfH - targetY) * heroWeight;
            targetS += (Math.min(0.9, fit) - targetS) * heroWeight;
          }
          const radius = targetS * 2.25;
          targetX = clamp(targetX, -Math.max(0, halfW - radius - 0.12), Math.max(0, halfW - radius - 0.12));
          targetY = clamp(targetY, -Math.max(0, halfH - radius - 0.12), Math.max(0, halfH - radius - 0.55));
        }
        curX += (targetX - curX) * k;
        curY += (targetY - curY) * k;
        curS += (targetS - curS) * k;

        let entryY = 0;
        if (planetReady) {
          entryT = Math.min(ENTRY_DUR, entryT + dt);
          const t = entryT / ENTRY_DUR;
          entryY = ENTRY_START_Y * (1 - (1 - Math.pow(1 - t, 3)));
        } else {
          entryY = ENTRY_START_Y;
        }
        dimU.value += ((POSE_DIM[poseRef.current] ?? 1) - dimU.value) * k;
        worldGroup.position.set(curX + px * 0.08, curY + entryY - py * 0.05, 0);
        worldGroup.scale.setScalar(curS);
        worldGroup.visible = true;

        spinPhase += dt * CONFIG.spin;
        planetGroup.rotation.y = initRot + spinPhase + curP * Math.PI * 1.6;
        sphere.update(dt, now, curS);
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
        window.removeEventListener("click", onClick);
        document.removeEventListener("visibilitychange", onVisibility);
        scene.traverse((o) => {
          const m = o as InstanceType<typeof THREE.Mesh>;
          if (m.geometry) m.geometry.dispose();
          const mat = m.material as InstanceType<typeof THREE.Material> | InstanceType<typeof THREE.Material>[] | undefined;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat?.dispose();
        });
        composer.dispose();
        sphere.dispose();
        renderer.dispose();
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
