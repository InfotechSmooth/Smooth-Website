// Approved neural artwork renderer. Canvas work starts only when the workflow is visible.
const brainClamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x));
const brainSmooth=x=>{x=brainClamp(x);return x*x*(3-2*x)};
const brainEase=x=>1-Math.pow(1-brainClamp(x),3);
let assetPromise;
export function loadBrainAsset(){
 if(!assetPromise)assetPromise=new Promise((resolve,reject)=>{
  const img=new Image();
  img.onload=()=>resolve(img);
  img.onerror=()=>{assetPromise=undefined;reject(new Error("Brain artwork failed to load"))};
  img.src="/images/neural-brain.webp";
 });
 return assetPromise;
}
export function createBrainRenderer(canvas,accent,brainAsset,reduce){
 const w=+canvas.dataset.w,h=+canvas.dataset.h,dp=Math.min(devicePixelRatio||1,1.5);
 canvas.width=Math.round(w*dp);canvas.height=Math.round(h*dp);
 const cx=canvas.getContext("2d");if(!cx)return null;cx.scale(dp,dp);
 const sw=450,sh=300,texture=document.createElement("canvas");texture.width=sw;texture.height=sh;
 const tx=texture.getContext("2d",{willReadFrequently:true});if(!tx)return null;tx.drawImage(brainAsset,0,0,sw,sh);
 const pixels=tx.getImageData(0,0,sw,sh),raw=pixels.data;
 const accentRgb=[parseInt(accent.slice(1,3),16),parseInt(accent.slice(3,5),16),parseInt(accent.slice(5,7),16)];
 // Retain original texture, luminance and transparency while mapping its
 // purple tones to the selected product's colour.
 for(let p=0;p<raw.length;p+=4){
   if(raw[p+3]<2)continue;
   const v=(Math.max(raw[p],raw[p+1],raw[p+2])*.55+(raw[p]+raw[p+1]+raw[p+2])/3*.45)/255;
   const white=brainSmooth((v-.35)/.65)*.83;
   const dark=.40+Math.min(1,v/.43)*.75;
   for(let k=0;k<3;k++)raw[p+k]=Math.round(brainClamp((accentRgb[k]*dark)*(1-white)+255*white,0,255));
 }
 tx.putImageData(pixels,0,0);
 const sample=(x,y)=>{const ix=Math.max(0,Math.min(sw-1,Math.round(x*sw))),iy=Math.max(0,Math.min(sh-1,Math.round(y*sh)));return (iy*sw+ix)*4};
 let rng=13371337; const rnd=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
 const points=[], count=w<250?850:1600;
 let attempts=0;
 while(points.length<count&&attempts++<count*25){
   const x=.01+rnd()*.98,y=.01+rnd()*.98,p=sample(x,y);
   if(raw[p+3]<115||rnd()>(raw[p+3]/255))continue;
   const angle=rnd()*Math.PI*2,dist=.15+rnd()*.35;
   points.push({x,y,sx:brainClamp(x+Math.cos(angle)*dist,-.18,1.18),sy:brainClamp(y+Math.sin(angle)*dist,-.17,1.17),
      delay:rnd()*.45,size:.40+rnd()*.90,c:'rgb('+raw[p]+','+raw[p+1]+','+raw[p+2]+')',phase:rnd()*6.283});
 }
 // Sparse connection network on top of the detailed anatomical mesh.
 const nodes=points.filter((_,i)=>i%Math.max(1,Math.floor(points.length/88))===0).slice(0,88);
 const edges=[],edgeKeys=new Set();
 nodes.forEach((a,i)=>{
   let nearest=[];
   nodes.forEach((b,j)=>{if(i===j)return;const d=Math.hypot((a.x-b.x)*1.5,a.y-b.y);if(d>.15||d<.018||raw[sample((a.x+b.x)/2,(a.y+b.y)/2)+3]<130)return;nearest.push([d,j])});
   nearest.sort((a,b)=>a[0]-b[0]).slice(0,2).forEach(([,j])=>{const k=[Math.min(i,j),Math.max(i,j)].join("-");if(!edgeKeys.has(k)){edgeKeys.add(k);edges.push([i,j])}});
 });
 const iw=Math.min(w*.96,h*.91*1.5),ih=iw/1.5,ox=(w-iw)/2,oy=(h-ih)/2-2;
 let born=performance.now(),rafId=0,last=0,stopped=false,wasActive=false,pausedAt=null;
 let visible=true;
 const visibleNow=()=>!document.hidden&&visible&&canvas.isConnected;
 function restart(){born=performance.now();last=0;sync()}
 function paint(now,staticView=false){
   if(stopped)return;
   const elapsed=staticView?10:Math.max(0,(now-born)/1000);
   const assemble=brainSmooth(elapsed/2.0),surface=brainSmooth((elapsed-.65)/1.45),mesh=brainSmooth((elapsed-.9)/1.25);
   const sway=staticView?0:Math.sin(now/2200)*.022*assemble, rise=staticView?0:Math.sin(now/1450)*1.6*assemble;
   cx.clearRect(0,0,w,h);
   cx.save();cx.translate(w/2,h/2+rise);
   cx.transform(1+sway,0,-sway*.18,1,0,0);cx.translate(-w/2,-h/2);
   // Detailed scaffold appears as the particles physically converge.
   cx.globalAlpha=surface;cx.drawImage(texture,ox,oy,iw,ih);
   const wave=staticView?2:((now-born)%4500)/4500*1.6-.3;
   cx.lineWidth=.55;
   for(const [i,j] of edges){
    const a=nodes[i],b=nodes[j],px=(a.x+b.x)/2,hit=Math.max(0,1-Math.abs(px-wave)/.12);
    cx.globalAlpha=mesh*(.13+hit*.62);cx.strokeStyle=hit>.35?'#eae4ff':accent;
    cx.beginPath();cx.moveTo(ox+a.x*iw,oy+a.y*ih);cx.lineTo(ox+b.x*iw,oy+b.y*ih);cx.stroke();
   }
   // Bright nerve pulses and tiny points within the brain volume.
   for(let i=0;i<nodes.length;i++){
    const a=nodes[i],hit=Math.max(0,1-Math.abs(a.x-wave)/.10);
    cx.globalAlpha=mesh*(.22+hit*.74);cx.fillStyle=hit>.25?'#ffffff':accent;
    cx.beginPath();cx.arc(ox+a.x*iw,oy+a.y*ih,.6+hit*1.5,0,Math.PI*2);cx.fill();
   }
   if(elapsed<2.65){
    for(let i=0;i<points.length;i++){
      const p=points[i],progress=brainEase((elapsed-p.delay)/1.4),fade=1-brainSmooth((elapsed-1.25)/1.4);
      const x=p.sx+(p.x-p.sx)*progress,y=p.sy+(p.y-p.sy)*progress;
      cx.globalAlpha=(.35+progress*.56)*fade;cx.fillStyle=p.c;
      cx.fillRect(ox+x*iw,oy+y*ih,p.size,p.size);
    }
   }
   cx.restore();cx.globalAlpha=1;
   canvas.dataset.formation=elapsed>=2.65?"formed":"forming";
   canvas.dataset.particles=String(points.length);
 }
 function frame(now){
   rafId=0;
   if(stopped||!visibleNow()||reduce.matches)return;
   if(now-last>=33){last=now;paint(now)}
   rafId=requestAnimationFrame(frame);
 }
 function sync(){
   if(stopped)return;
   const active=visibleNow();
   if(reduce.matches){if(rafId)cancelAnimationFrame(rafId);rafId=0;paint(performance.now(),true);return}
   if(!active){if(rafId)cancelAnimationFrame(rafId);rafId=0;if(wasActive)pausedAt=performance.now();wasActive=false;return}
   if(!wasActive&&pausedAt!==null){born+=performance.now()-pausedAt;pausedAt=null}
   wasActive=true;
   if(!rafId){paint(performance.now());rafId=requestAnimationFrame(frame)}
 }
 return {restart,sync,setVisible(v){visible=v;sync()},stop(){stopped=true;if(rafId)cancelAnimationFrame(rafId)}};
}

