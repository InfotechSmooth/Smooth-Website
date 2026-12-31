"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent } from "react";
import type { Workflow } from "@/lib/workflows";
import styles from "./NeuralWorkflow.module.css";

const mobileQuery = "(max-width: 640px)";
const reducedQuery = "(prefers-reduced-motion: reduce)";
function subscribeQuery(query: string, cb: () => void) {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const subscribeMobile = (cb: () => void) => subscribeQuery(mobileQuery, cb);
const subscribeReduced = (cb: () => void) => subscribeQuery(reducedQuery, cb);
const serverFalse = () => false;
const getMobile = () => window.matchMedia(mobileQuery).matches;
const getReduced = () => window.matchMedia(reducedQuery).matches;

function Brain({ x, y, w, h, accent, active, replay, reduced }: {
  x: number; y: number; w: number; h: number; accent: string;
  active: boolean; replay: number; reduced: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el || !active) return;
    let disposed = false;
    let stop: (() => void) | undefined;
    // Load the renderer and original artwork only when the diagram is on-screen.
    void import("@/lib/neural-brain").then(async ({ createBrainRenderer, loadBrainAsset }) => {
      const image = await loadBrainAsset();
      if (disposed) return;
      const instance = createBrainRenderer(el, accent, image, { matches: reduced });
      if (!instance) return;
      stop = instance.stop;
      el.parentElement?.setAttribute("data-ready", "true");
      instance.sync();
    }).catch(() => { /* The static artwork is the fallback. */ });
    return () => {
      disposed = true;
      stop?.();
      el.parentElement?.removeAttribute("data-ready");
    };
  }, [active, accent, w, h, replay, reduced]);
  return <foreignObject x={x} y={y} width={w} height={h}>
    <div className={styles.brain}>
      {/* The static, transparent illustration is intentionally lazy-loaded and
          shares space with the animated canvas, so it cannot shift layout. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/neural-brain.webp" alt="" loading="lazy" decoding="async" width={840} height={560} className={styles.fallback} style={{ filter: "grayscale(1) sepia(.2)" }} />
      <canvas ref={canvas} data-w={w} data-h={h} className={styles.brainCanvas} aria-hidden="true" />
    </div>
  </foreignObject>;
}

function Line({ d, accent, manual, delay = 0 }: { d: string; accent: string; manual?: boolean; delay?: number }) {
  return <g fill="none" stroke={accent}>
    <path d={d} strokeWidth={manual ? 1.15 : 1.5} opacity={manual ? .48 : .58} strokeDasharray={manual ? "3 5" : undefined} />
    {!manual && <path d={d} pathLength={317} className={styles.pulse} style={{ animationDelay: `${-delay * .39}s` }} />}
  </g>;
}

function Card({ x, y, w, h, label, accent, output, mobile }: { x: number; y: number; w: number; h: number; label: string; accent: string; output?: boolean; mobile: boolean }) {
  const font = mobile ? 10.8 : 13;
  return <g>
    <rect x={x} y={y} width={w} height={h} rx={8} fill="white" stroke={accent} strokeOpacity=".28" />
    <rect x={x + 10} y={y + (h - 20) / 2} width={20} height={20} rx={5} fill={accent} fillOpacity=".10" />
    <path d={output ? "m0 5 4 4 7-8" : "M0 1h10M0 5h10M0 9h7"} transform={`translate(${x+15} ${y+(h-10)/2})`} fill="none" stroke={accent} strokeWidth={1.5} strokeLinecap="round" />
    <text x={x+37} y={y+h/2+font*.34} fill="#38334f" fontSize={font} fontWeight={550}>{label}</text>
  </g>;
}

function Diagram({ workflow: d, connected, mobile, active, replay, reduced }: {
  workflow: Workflow; connected: boolean; mobile: boolean; active: boolean; replay: number; reduced: boolean;
}) {
  const dots = useId();
  const W = mobile ? 360 : 1000, H = mobile ? 530 : 360;
  const a = connected ? d.accent : "#858194";
  const lx = 28, rx = 748, cw = 224, ch = 46, ys = [56,122,188,254], ty = [90,160,230];
  const mx = [12,184], my = [43,95], oy = [382,434], tx = [12,184,98], mt = [201,201,265];
  const caption = (x: number, y: number, label: string, align: "start" | "middle" = "start") => <text x={x} y={y} fill={a} textAnchor={align} fontSize={10} fontWeight={700} letterSpacing=".7">{label}</text>;
  const task = (x: number, y: number, w: number, label: string) => <g key={label}><rect x={x} y={y} width={w} height={40} rx={8} fill="white" stroke="#dbd6e0"/><text x={x+w/2} y={y+25} fill="#625e75" textAnchor="middle" fontSize={mobile?11:12} fontWeight={550}>{label}</text></g>;
  const brain = (x: number,y: number,w: number,h: number,cy: number) => <g>
    <ellipse cx={x+w/2} cy={y+h*.56} rx={w*.43} ry={h*.37} fill={a} opacity=".035" />
    <Brain x={x} y={y} w={w} h={h} accent={a} active={active} replay={replay} reduced={reduced} />
    <text x={x+w/2} y={cy} textAnchor="middle" fill={a} fontSize={mobile?15:17} fontWeight={750}>{d.center[0]}</text>
    <text x={x+w/2} y={cy+16} textAnchor="middle" fill="#625e75" fontSize={mobile?10:12} fontWeight={550}>{d.center[1]}</text>
  </g>;
  return <svg viewBox={`0 0 ${W} ${H}`} className={styles.diagram} aria-hidden="true" focusable="false">
    <defs><pattern id={dots} width={17} height={17} patternUnits="userSpaceOnUse"><circle cx={8} cy={8} r=".65" fill={a} opacity=".14"/></pattern></defs>
    <rect width={W} height={H} fill={connected ? d.tint : "#fbfafc"} />
    <rect width={W} height={H} fill={`url(#${dots})`} />
    {mobile ? <>
      {caption(12,27,"INPUTS")}{caption(12,365,"OUTPUTS")}
      {connected ? <>
        {d.input.map((_,i) => { const bx=mx[i%2]+82,by=my[Math.floor(i/2)]+40,ex=146+(i%2)*68; return <Line key={i} d={`M ${bx} ${by} C ${bx} ${by+45}, ${ex} 158, ${ex} 203`} accent={a} delay={i}/>; })}
        {d.output.map((_,i) => { const bx=mx[i%2]+82,by=oy[Math.floor(i/2)],sx=132+(i%2)*96; return <Line key={i} d={`M ${sx} 286 C ${sx} 336, ${bx} ${by-31}, ${bx} ${by}`} accent={a} delay={i+1}/>; })}
        {brain(65,151,230,170,332)}
      </> : <>
        {d.input.flatMap((_,i)=>d.manual.map((_,j)=>{const bx=mx[i%2]+82,by=my[Math.floor(i/2)]+40,t=tx[j]+82;return <Line key={`i${i}-${j}`} d={`M ${bx} ${by} C ${bx} ${by+45}, ${t} ${mt[j]-35}, ${t} ${mt[j]}`} accent={a} manual/>}))}
        {d.manual.flatMap((_,j)=>d.output.map((_,i)=>{const bx=mx[i%2]+82,by=oy[Math.floor(i/2)],t=tx[j]+82;return <Line key={`o${i}-${j}`} d={`M ${t} ${mt[j]+40} C ${t} ${mt[j]+66}, ${bx} ${by-40}, ${bx} ${by}`} accent={a} manual/>}))}
        {d.manual.map((label,i)=>task(tx[i],mt[i],164,label))}
      </>}
      {d.input.map((label,i)=><Card key={label} x={mx[i%2]} y={my[Math.floor(i/2)]} w={164} h={40} label={label} accent={a} mobile/>)}
      {d.output.map((label,i)=><Card key={label} x={mx[i%2]} y={oy[Math.floor(i/2)]} w={164} h={40} label={label} accent={a} mobile output/>)}
    </> : <>
      {caption(lx,33,"INPUTS")}{caption(500,33,"PROCESSING","middle")}{caption(rx,33,"OUTPUTS")}
      {connected ? <>
        {ys.map((y,i)=>{const mid=y+ch/2,e=120+i*24;return <g key={i}><Line d={`M ${lx+cw} ${mid} C 315 ${mid}, 340 ${e}, 396 ${e}`} accent={a} delay={i}/><Line d={`M 604 ${e} C 660 ${e}, 688 ${mid}, ${rx} ${mid}`} accent={a} delay={i+1}/></g>})}
        {brain(326,46,348,246,305)}
      </> : <>
        {ys.flatMap((y,i)=>ty.map((t,j)=><Line key={`i${i}-${j}`} d={`M ${lx+cw} ${y+ch/2} C 350 ${y+ch/2}, 350 ${t+20}, 425 ${t+20}`} accent={a} manual/>))}
        {ty.flatMap((t,j)=>ys.map((y,i)=><Line key={`o${i}-${j}`} d={`M 575 ${t+20} C 650 ${t+20}, 640 ${y+ch/2}, ${rx} ${y+ch/2}`} accent={a} manual/>))}
        {d.manual.map((label,i)=>task(425,ty[i],150,label))}
      </>}
      {d.input.map((label,i)=><Card key={label} x={lx} y={ys[i]} w={cw} h={ch} label={label} accent={a} mobile={false}/>)}
      {d.output.map((label,i)=><Card key={label} x={rx} y={ys[i]} w={cw} h={ch} label={label} accent={a} mobile={false} output/>)}
    </>}
  </svg>;
}

export default function NeuralWorkflow({ workflow }: { workflow: Workflow }) {
  const mobile = useSyncExternalStore(subscribeMobile,getMobile,serverFalse);
  const reduced = useSyncExternalStore(subscribeReduced,getReduced,serverFalse);
  const [value, setValue] = useState(100);
  const [replay, setReplay] = useState(0);
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const valueRef = useRef(100);
  const raf = useRef(0);
  const drag = useRef(false);
  const heading = useId();
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const obs = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }, { threshold: .05 });
    obs.observe(el);
    document.addEventListener("visibilitychange",update);
    return () => { obs.disconnect(); document.removeEventListener("visibilitychange",update); cancelAnimationFrame(raf.current); };
  },[]);
  function update(n: number) {
    const next = Math.max(0,Math.min(100,n));
    valueRef.current=next;
    setValue(next);
  }
  function animate(target: number, duration = 750) {
    cancelAnimationFrame(raf.current);
    if(reduced) { update(target); return; }
    const start = valueRef.current, born=performance.now();
    function tick(now:number) {
      const fraction=Math.min(1,(now-born)/duration);
      update(start+(target-start)*(1-Math.pow(1-fraction,3)));
      if(fraction<1) raf.current=requestAnimationFrame(tick);
    }
    raf.current=requestAnimationFrame(tick);
  }
  function startReplay() {
    cancelAnimationFrame(raf.current);
    setReplay(n=>n+1);
    if(reduced) { update(100); return; }
    update(0);
    raf.current=requestAnimationFrame(()=>animate(100,2300));
  }
  function move(e:PointerEvent<HTMLDivElement>) {
    const rect=e.currentTarget.getBoundingClientRect();
    update((e.clientX-rect.left)/rect.width*100);
  }
  const active=visible && value > 24;
  return <section id="workflow" data-neural-workflow={workflow.id} className={`container-page ${styles.section}`} aria-labelledby={heading}
    style={{ "--workflow-accent":workflow.accent,"--workflow-tint":workflow.tint } as CSSProperties}>
    <div className={styles.intro}>
      <div><p className={styles.kicker}>{workflow.eyebrow}</p><h2 id={heading} className="text-display-md">{workflow.title}</h2></div>
      <p className={styles.description}>{workflow.description}</p>
    </div>
    <div className={styles.panel}>
      <div className={styles.topbar}>
        <div className={styles.switch} role="group" aria-label="Compare workflows">
          <button type="button" onClick={()=>animate(0)} aria-pressed={value===0}>{workflow.comparison?.before ?? "Manual workflow"}</button>
          <button type="button" onClick={()=>animate(100)} aria-pressed={value===100}>{workflow.comparison?.after ?? `With ${workflow.name}`}</button>
        </div>
        <button type="button" className={styles.replay} onClick={startReplay} aria-label="Replay workflow animation"><span aria-hidden="true">↻</span> Replay</button>
      </div>
      <p className="sr-only">Illustrative {workflow.name} workflow. Inputs: {workflow.input.join(", ")}. Manual tasks: {workflow.manual.join(", ")}. Outputs: {workflow.output.join(", ")}. {workflow.planned?"Planned features subject to change.":""}</p>
      <div ref={stage} className={styles.stage} data-active={active} data-progress={Math.round(value)}
        onPointerDown={e=>{ if(e.button!==0||!e.isPrimary)return; cancelAnimationFrame(raf.current);drag.current=true;e.currentTarget.setPointerCapture(e.pointerId);move(e); }}
        onPointerMove={e=>{ if(drag.current)move(e); }} onPointerUp={()=>{drag.current=false;}} onPointerCancel={()=>{drag.current=false;}}>
        <div className={styles.layer}><Diagram workflow={workflow} connected={false} mobile={mobile} active={false} replay={replay} reduced={reduced}/></div>
        <div className={styles.layer} style={{clipPath:`inset(0 ${100-value}% 0 0)`}}><Diagram workflow={workflow} connected mobile={mobile} active={active} replay={replay} reduced={reduced}/></div>
        {value>0&&value<100&&<div className={styles.divider} style={{left:`${value}%`}} aria-hidden="true"><span>‹ ›</span></div>}
      </div>
      <div className={styles.controls}>
        <span>{workflow.comparison?.beforeShort ?? "Manual"}</span>
        <input type="range" min={0} max={100} step={1} value={Math.round(value)} aria-label={workflow.comparison ? "Compare unstructured and coordinated project workflows" : "Compare manual and connected workflow"} aria-valuetext={`${Math.round(value)}% ${workflow.comparison?.afterShort.toLowerCase() ?? "connected"} workflow`} onChange={e=>{cancelAnimationFrame(raf.current);update(Number(e.currentTarget.value));}}/>
        <span>{workflow.comparison?.afterShort ?? "Connected"}</span>
      </div>
    </div>
    <p className={styles.note}>{workflow.comparison?.note ?? (workflow.planned?"Planned workflow; features are subject to change. SmartQuote is not yet available.":"Illustrative business workflow. The neural graphic is a visual metaphor, not a claim of AI-powered processing.")}</p>
  </section>;
}
