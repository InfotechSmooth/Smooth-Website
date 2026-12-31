/**
 * Living Data Sphere — shared visual for the whole site.
 *
 * A dense, luminous sphere built from thousands of instanced particles (one draw call),
 * a fine network of great-circle connections (one draw call), flowing surface currents,
 * pulses of light travelling through the network, a breathing radius and a soft
 * atmospheric rim. All motion happens in shaders; the CPU only advances a few uniforms.
 *
 * Used by PlanetScene, which owns the renderer, scroll choreography and camera.
 */
type T = typeof import("three");

export interface DataSphere {
  group: import("three").Group;
  update: (dt: number, now: number, worldScale: number) => void;
  scatter: () => void;
  dispose: () => void;
}

interface Opts {
  mobile: boolean;
  radius: number;
  dim: { value: number };
}

const PULSES = 4;

/* ---- small deterministic helpers (no dependencies) ---- */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash3(x: number, y: number, z: number) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function vnoise(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const s = (t: number) => t * t * (3 - 2 * t);
  const u = s(xf), v = s(yf), w = s(zf);
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  const c = (dx: number, dy: number, dz: number) => hash3(xi + dx, yi + dy, zi + dz);
  return l(
    l(l(c(0, 0, 0), c(1, 0, 0), u), l(c(0, 1, 0), c(1, 1, 0), u), v),
    l(l(c(0, 0, 1), c(1, 0, 1), u), l(c(0, 1, 1), c(1, 1, 1), u), v),
    w,
  );
}

/* ---- shared GLSL: breathing, pulses, palette ---- */
const COMMON = /* glsl */ `
  uniform float uTime;
  uniform float uR;
  uniform vec3 uPulseDir[${PULSES}];
  uniform float uPulseAge[${PULSES}];
  float pulseAt(vec3 d){
    float p = 0.0;
    for (int i = 0; i < ${PULSES}; i++){
      float a = acos(clamp(dot(d, uPulseDir[i]), -1.0, 1.0));
      float front = uPulseAge[i] * 0.9;
      float w = 0.16;
      float k = (a - front) / w;
      p += exp(-k*k) * (1.0 - smoothstep(1.2, 3.0, uPulseAge[i]));
    }
    return p;
  }
  float breathe(){ return 1.0 + 0.028 * sin(uTime * 0.9) + 0.008 * sin(uTime * 1.7 + 1.3); }
  vec3 palette(float n, float hi){
    vec3 emerald = vec3(0.56, 0.38, 0.18);
    vec3 cyan = vec3(0.82, 0.65, 0.40);
    vec3 blue = vec3(0.30, 0.40, 0.58);
    vec3 turq = vec3(1.0, 0.87, 0.64);
    vec3 c = mix(emerald, cyan, smoothstep(0.5, 0.8, n));
    c = mix(c, blue, smoothstep(0.8, 0.98, n) * 0.85);
    return mix(c, turq, hi);
  }
`;

const PARTICLE_VS = /* glsl */ `
  attribute vec2 corner;
  attribute vec3 dir;
  attribute vec4 aux; // seed, radius multiplier, size multiplier, brightness multiplier
  uniform float uSize;
  uniform float uScale;
  uniform float uDim;
  varying vec2 vC;
  varying vec3 vCol;
  varying float vA;
  varying vec3 vViewPos;
  varying vec3 vMetal;
  varying float vHollow;
  attribute float lift;
  uniform float uScatter;
  ${COMMON}
  mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
  void main(){
    float seed = aux.x;
    vec3 d0 = dir;
    // flowing currents: latitude bands slide at different speeds and directions
    float lat = d0.y;
    float ang = uTime * (0.10 * sin(lat * 3.2 + 0.8) + 0.035) + 0.22 * sin(uTime * 0.31 + lat * 5.0);
    vec3 d = rotY(ang) * d0;
    // slow undulation so the surface ripples rather than slides rigidly
    d += 0.009 * vec3(sin(d.y*7.0 + uTime*0.8 + seed*6.2831), sin(d.z*6.0 - uTime*0.7), sin(d.x*8.0 + uTime*0.6 + seed*3.0));
    d = normalize(d);
    float wave = 0.012 * sin(dot(d, vec3(0.6,0.5,0.6)) * 9.0 - uTime * 1.3);
    vec3 p = d * uR * aux.y * (1.0 + wave) * breathe();

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec3 centre = (modelViewMatrix * vec4(0.0,0.0,0.0,1.0)).xyz;
    vec3 nrm = normalize(mv.xyz - centre);
    float facing = dot(nrm, normalize(-mv.xyz));
    float front = 0.18 + 0.82 * smoothstep(-0.1, 0.65, facing);
    float limb = pow(1.0 - clamp(abs(facing), 0.0, 1.0), 2.2);

    // brightness: travelling waves + twinkle-free variation + pulses
    float wv = 0.5 + 0.5 * sin(dot(d0, vec3(0.8,0.3,-0.5)) * 7.0 - uTime * 1.1 + seed * 2.0);
    float pulse = pulseAt(d0);
    float b = aux.w * (0.42 + 0.58 * wv) * (1.0 + 0.8 * pulse) * (1.0 + 0.15 * limb);
    float n = 0.5 + 0.5 * sin(d0.x * 2.6 + d0.y * 1.7 - d0.z * 2.1 + uTime * 0.12 + seed * 1.5);
    float hi = clamp(step(0.9, seed) * 0.8 + pulse * 0.7, 0.0, 1.0);
    vec3 light = normalize(vec3(-0.65, 0.85, 1.0));
    float diffuse = max(dot(nrm, light), 0.0);
    float spec = pow(max(dot(reflect(-light, nrm), normalize(-mv.xyz)), 0.0), 18.0);
    vec3 metal = mix(vec3(0.48, 0.32, 0.16), vec3(0.95, 0.79, 0.52), seed);
    metal = mix(metal, vec3(0.34, 0.45, 0.65), step(0.94, seed));
    vCol = (metal * (0.35 + 0.65 * diffuse) * front + vec3(0.9, 0.78, 0.56) * spec * 0.35) * uDim;
    vA = 1.0;
    vC = corner;
    float s = uSize * aux.z * uScale * (1.0 + 0.08 * pulse) * (0.95 + 0.1 * wv);
    vec3 tangent = normalize(cross(d, abs(d.y) > 0.95 ? vec3(1.,0.,0.) : vec3(0.,1.,0.)));
    vec3 bitangent = cross(d, tangent);
    float a = seed * 6.283185 + uScatter * (seed - 0.5) * 12.0;
    vec2 q = mat2(cos(a),-sin(a),sin(a),cos(a)) * corner;
    vec3 drift = normalize(d + tangent * (seed - 0.5) * 1.8 + bitangent * sin(seed * 47.0) * 0.7);
    vec3 facet = p + drift * uScatter * (0.8 + seed * 3.0) + (tangent*q.x + bitangent*q.y + d*lift) * s;
    vMetal = metal;
    vHollow = step(0.965, seed);
    mv = modelViewMatrix * vec4(facet,1.0);
    vViewPos = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const PARTICLE_FS = /* glsl */ `
  varying vec2 vC;
  varying vec3 vCol;
  varying float vA;
  varying vec3 vViewPos;
  varying vec3 vMetal;
  varying float vHollow;
  void main(){
    vec3 n = normalize(cross(dFdx(vViewPos), dFdy(vViewPos)));
    vec3 v = normalize(-vViewPos);
    if(dot(n,v)<0.0) n=-n;
    vec3 l = normalize(vec3(-0.75,0.8,0.65));
    vec3 r = reflect(-v,n);
    float key = pow(max(dot(r,l),0.0),12.0);
    float strip = pow(max(dot(r,normalize(vec3(-0.9,0.25,0.45))),0.0),40.0);
    float rim = pow(max(dot(r,normalize(vec3(0.8,0.4,-0.2))),0.0),9.0);
    float edge = min((vC.y+0.5)/1.5, min((1.0-vC.y)/3.0+vC.x/1.732,(1.0-vC.y)/3.0-vC.x/1.732));
    if(vHollow>0.5 && edge>0.055) discard;
    vec3 col = vMetal*(0.25+0.65*max(dot(n,l),0.0)+1.5*key)+vec3(1.0,0.88,0.65)*strip*1.5+vec3(0.35,0.48,0.72)*rim*0.45;
    col += vMetal*0.25*(1.0-smoothstep(0.0,0.035,edge));
    gl_FragColor=vec4(col/(1.0+col*0.35),1.0);
  }
`;

const LINE_VS = /* glsl */ `
  attribute vec3 dir;
  attribute float seed;
  uniform float uDim;
  varying vec3 vCol;
  ${COMMON}
  void main(){
    vec3 d = dir;
    float wave = 0.012 * sin(dot(d, vec3(0.6,0.5,0.6)) * 9.0 - uTime * 1.3);
    vec3 p = d * uR * 1.004 * (1.0 + wave) * breathe();
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec3 centre = (modelViewMatrix * vec4(0.0,0.0,0.0,1.0)).xyz;
    float facing = dot(normalize(mv.xyz - centre), normalize(-mv.xyz));
    float front = 0.18 + 0.82 * smoothstep(-0.3, 0.45, facing);
    float limb = pow(1.0 - clamp(abs(facing), 0.0, 1.0), 2.0);
    float pulse = pulseAt(d);
    float n = 0.5 + 0.5 * sin(d.x * 2.4 - d.y * 1.5 + d.z * 2.0 + uTime * 0.1);
    float b = (0.30 + 0.12 * limb + 0.7 * pulse) * front;
    vCol = palette(0.25 + n * 0.55, clamp(pulse, 0.0, 1.0)) * b * uDim * 0.55;
    gl_Position = projectionMatrix * mv;
  }
`;
const LINE_FS = /* glsl */ `
  varying vec3 vCol;
  void main(){ gl_FragColor = vec4(vCol, max(vCol.r, max(vCol.g, vCol.b))); }
`;

const SHELL_VS = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;
const SHELL_FS = /* glsl */ `
  uniform float uDim; uniform vec3 uColor; uniform float uPow; uniform float uAmt;
  varying vec3 vN; varying vec3 vV;
  void main(){
    float f = pow(1.0 - clamp(dot(vN, vV), 0.0, 1.0), uPow);
    gl_FragColor = vec4(uColor * f * uAmt * uDim, f * uAmt * uDim);
  }
`;
const CORE_FS = /* glsl */ `
  uniform float uDim;
  varying vec3 vN; varying vec3 vV;
  void main(){
    float f = 1.0 - clamp(dot(vN, vV), 0.0, 1.0);
    vec3 c = mix(vec3(0.008, 0.035, 0.07), vec3(0.12, 0.09, 0.055), pow(f, 2.0));
    gl_FragColor = vec4(c, 0.78 * (0.55 + 0.45 * uDim));
  }
`;

export function createDataSphere(THREE: T, { mobile, radius, dim }: Opts): DataSphere {
  const rand = rng(20260);
  const group = new THREE.Group();

  /* ---------- particle positions ---------- */
  const N = mobile ? 1100 : 2800;
  const dirs = new Float32Array(N * 3);
  const aux = new Float32Array(N * 4);
  const nSurface = Math.floor(N * 0.88);
  const nCluster = Math.floor(N * 0.04);
  const nInner = Math.floor(N * 0.06);
  let k = 0;
  const put = (x: number, y: number, z: number, rm: number, sm: number, bm: number) => {
    const l = Math.hypot(x, y, z) || 1;
    dirs[k * 3] = x / l;
    dirs[k * 3 + 1] = y / l;
    dirs[k * 3 + 2] = z / l;
    aux[k * 4] = rand();
    aux[k * 4 + 1] = rm;
    aux[k * 4 + 2] = sm;
    aux[k * 4 + 3] = bm;
    k++;
  };
  const golden = Math.PI * (3 - Math.sqrt(5));
  // even, jittered body of the surface
  for (let i = 0; i < nSurface; i++) {
    const y = 1 - (2 * (i + 0.5)) / nSurface;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    const j = 0.008;
    put(Math.cos(th) * r + (rand() - 0.5) * j, y + (rand() - 0.5) * j, Math.sin(th) * r + (rand() - 0.5) * j,
      0.995 + rand() * 0.012, 0.7 + rand() * 0.6, 0.55 + rand() * 0.6);
  }
  // denser organic filaments and clusters (rejection sampled by noise)
  let guard = 0;
  for (let i = 0; i < nCluster && guard < nCluster * 40; guard++) {
    const u = rand() * 2 - 1, th = rand() * Math.PI * 2, r = Math.sqrt(1 - u * u);
    const x = r * Math.cos(th), y = u, z = r * Math.sin(th);
    const n = vnoise(x * 3.2 + 7, y * 3.2, z * 3.2) * 0.65 + vnoise(x * 7.5, y * 7.5 + 3, z * 7.5) * 0.35;
    if (rand() < Math.pow(Math.max(0, n - 0.35) * 2.2, 1.6)) {
      put(x, y, z, 0.99 + rand() * 0.025, 0.6 + rand() * 1.0, 0.7 + rand() * 0.9);
      i++;
    }
  }
  // inner depth shells
  for (let i = 0; i < nInner; i++) {
    const u = rand() * 2 - 1, th = rand() * Math.PI * 2, r = Math.sqrt(1 - u * u);
    put(r * Math.cos(th), u, r * Math.sin(th), 0.76 + rand() * 0.2, 0.6 + rand() * 0.5, 0.3 + rand() * 0.35);
  }
  // sparse outer haze
  while (k < N) {
    const u = rand() * 2 - 1, th = rand() * Math.PI * 2, r = Math.sqrt(1 - u * u);
    put(r * Math.cos(th), u, r * Math.sin(th), 1.03 + rand() * 0.12, 0.8 + rand() * 0.9, 0.3 + rand() * 0.5);
  }

  const pGeo = new THREE.InstancedBufferGeometry();
  const corners = [-0.866,-0.5, 0.866,-0.5, 0,0, 0.866,-0.5, 0,1, 0,0, 0,1, -0.866,-0.5, 0,0];
  const lifts = [0,0,0.48,0,0,0.48,0,0,0.48];
  pGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(lifts.flatMap((z,i)=>[corners[i*2],corners[i*2+1],z])),3));
  pGeo.setAttribute("corner", new THREE.BufferAttribute(new Float32Array(corners),2));
  pGeo.setAttribute("lift", new THREE.BufferAttribute(new Float32Array(lifts),1));
  pGeo.setAttribute("dir", new THREE.InstancedBufferAttribute(dirs, 3));
  pGeo.setAttribute("aux", new THREE.InstancedBufferAttribute(aux, 4));
  pGeo.instanceCount = N;

  const shared = {
    uTime: { value: 0 },
    uR: { value: radius },
    uDim: dim,
    uPulseDir: { value: Array.from({ length: PULSES }, () => new THREE.Vector3(0, 1, 0)) },
    uPulseAge: { value: Array.from({ length: PULSES }, (_, i) => -i * 0.9 - 0.2) },
  };
  const pMat = new THREE.ShaderMaterial({
    uniforms: { ...shared, uSize: { value: mobile ? 0.088 : 0.073 }, uScale: { value: 1 }, uScatter: { value: 0 } },
    vertexShader: PARTICLE_VS,
    side: THREE.DoubleSide,
    fragmentShader: PARTICLE_FS,
    transparent: false,
    depthWrite: true,
    depthTest: true,
    blending: THREE.NormalBlending,
  });
  const particles = new THREE.Mesh(pGeo, pMat);
  particles.frustumCulled = false;
  particles.renderOrder = 2;

  /* ---------- connection network (great-circle segments) ---------- */
  const M = mobile ? 100 : 240;
  const nodes: number[][] = [];
  const minD = Math.cos(Math.sqrt((4 * Math.PI) / M) * 0.72);
  for (let tries = 0; nodes.length < M && tries < M * 60; tries++) {
    const u = rand() * 2 - 1, th = rand() * Math.PI * 2, r = Math.sqrt(1 - u * u);
    const v = [r * Math.cos(th), u, r * Math.sin(th)];
    let ok = true;
    for (let j = 0; j < nodes.length; j++) {
      if (v[0] * nodes[j][0] + v[1] * nodes[j][1] + v[2] * nodes[j][2] > minD) { ok = false; break; }
    }
    if (ok) nodes.push(v);
  }
  const spacing = Math.sqrt((4 * Math.PI) / nodes.length);
  const maxAng = spacing * 1.7;
  const cosMax = Math.cos(maxAng);
  const edges = new Set<number>();
  const pairs: [number, number][] = [];
  for (let i = 0; i < nodes.length; i++) {
    const cand: [number, number][] = [];
    for (let j = 0; j < nodes.length; j++) {
      if (j === i) continue;
      const d = nodes[i][0] * nodes[j][0] + nodes[i][1] * nodes[j][1] + nodes[i][2] * nodes[j][2];
      if (d > cosMax) cand.push([d, j]);
    }
    cand.sort((a, b) => b[0] - a[0]);
    const take = 3 + (rand() < 0.3 ? 1 : 0);
    for (let c = 0; c < Math.min(take, cand.length); c++) {
      const j = cand[c][1];
      const key = Math.min(i, j) * nodes.length + Math.max(i, j);
      if (!edges.has(key) && rand() < 0.9) {
        edges.add(key);
        pairs.push([i, j]);
      }
    }
  }
  const SUB = 4;
  const lp = new Float32Array(pairs.length * SUB * 2 * 3);
  const slerp = (a: number[], b: number[], t: number) => {
    const d = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const om = Math.acos(d);
    const so = Math.sin(om) || 1;
    const wa = Math.sin((1 - t) * om) / so;
    const wb = Math.sin(t * om) / so;
    return [a[0] * wa + b[0] * wb, a[1] * wa + b[1] * wb, a[2] * wa + b[2] * wb];
  };
  let o = 0;
  for (const [i, j] of pairs) {
    for (let s = 0; s < SUB; s++) {
      const a = slerp(nodes[i], nodes[j], s / SUB);
      const b = slerp(nodes[i], nodes[j], (s + 1) / SUB);
      lp[o++] = a[0]; lp[o++] = a[1]; lp[o++] = a[2];
      lp[o++] = b[0]; lp[o++] = b[1]; lp[o++] = b[2];
    }
  }
  const lGeo = new THREE.BufferGeometry();
  lGeo.setAttribute("dir", new THREE.BufferAttribute(lp, 3));
  lGeo.setAttribute("position", new THREE.BufferAttribute(lp, 3));
  const lMat = new THREE.ShaderMaterial({
    uniforms: { ...shared },
    vertexShader: LINE_VS,
    fragmentShader: LINE_FS,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
  });
  const lines = new THREE.LineSegments(lGeo, lMat);
  lines.frustumCulled = false;
  lines.renderOrder = 1;

  /* ---------- core body + atmospheric rim ---------- */
  const seg = mobile ? 48 : 96;
  const coreMat = new THREE.ShaderMaterial({
    uniforms: { uDim: dim },
    vertexShader: SHELL_VS,
    fragmentShader: CORE_FS,
    transparent: true,
    depthWrite: false,
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.97, seg, seg), coreMat);
  core.renderOrder = 0;
  const rimMat = new THREE.ShaderMaterial({
    uniforms: { uDim: dim, uColor: { value: new THREE.Vector3(0.77, 0.58, 0.32) }, uPow: { value: 4.5 }, uAmt: { value: 0.45 } },
    vertexShader: SHELL_VS,
    fragmentShader: SHELL_FS,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const rim = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.07, seg, seg), rimMat);
  rim.renderOrder = 3;

  group.add(particles);

  /* ---------- per-frame ---------- */
  const rnd = rng(77);
  const randDir = (v: import("three").Vector3) => {
    const u = rnd() * 2 - 1, th = rnd() * Math.PI * 2, r = Math.sqrt(1 - u * u);
    v.set(r * Math.cos(th), u, r * Math.sin(th));
  };
  const pd = shared.uPulseDir.value;
  const pa = shared.uPulseAge.value;
  pd.forEach(randDir);
  let t = 0;
  let burst = -1;
  return {
    scatter() { if (burst < 0) burst = 0; },
    group,
    update(dt, _now, _worldScale) {
      t += dt;
      shared.uTime.value = t;
      if (burst >= 0) {
        burst += dt;
        const phase = Math.min(1, burst / 3.2);
        pMat.uniforms.uScatter.value = Math.pow(Math.sin(Math.PI * phase), 1.5);
        if (phase >= 1) { burst = -1; pMat.uniforms.uScatter.value = 0; }
      }
      pMat.uniforms.uScale.value = 1;
      for (let i = 0; i < PULSES; i++) {
        pa[i] += dt;
        if (pa[i] > 3.4) {
          pa[i] = 0;
          randDir(pd[i]);
        }
      }
    },
    dispose() {
      pGeo.dispose(); pMat.dispose(); lGeo.dispose(); lMat.dispose();
      core.geometry.dispose(); coreMat.dispose(); rim.geometry.dispose(); rimMat.dispose();
    },
  };
}
