import { jsFlow, loadFlow } from './nexus-vector';
export function startFlow(canvas: HTMLCanvasElement, control: HTMLButtonElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) { document.body.classList.add('nx-paused'); return; }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let engine = jsFlow, paused = reduced.matches, width = 1, height = 1, time = 0, raf = 0, last = 0;
  const cursor = { x:-500, y:-500 };
  const dots = Array.from({length:1400},()=>({x:0,y:0}));
  const seed = (p:typeof dots[number]) => { p.x = Math.random()*width; p.y = Math.random()*height; };
  function paint() {
    const c = ctx!;
    time += .007;
    c.fillStyle='rgba(7,13,24,.057)'; c.fillRect(0,0,width,height);
    const count = Math.min(dots.length,Math.max(380, Math.round(width*height/840)));
    for (let j=0;j<2;j++) {
      c.beginPath(); c.lineWidth=1.15; c.strokeStyle=j?'#e9ad55':'#50e0d1';
      for (let i=j;i<count;i+=2) {
        const p=dots[i], x=p.x, y=p.y, u=x/width, v=y/height;
        const phase=.5+.5*Math.sin(time+5*u-4*v);
        const a=2.25*(Math.sin(x*.005+time)+Math.sin(y*.006-time*.7)+Math.sin((x+y)*.003+time*.45));
        const dx=x-cursor.x,dy=y-cursor.y,pull=Math.max(0,1-Math.hypot(dx,dy)/150);
        p.x+=2.1*Math.cos(a)+engine.flow_x(u,v,phase)*740-dy*pull*.05;
        p.y+=2.1*Math.sin(a)+engine.flow_y(u,v,phase)*740+dx*pull*.05;
        c.moveTo(x,y); c.lineTo(p.x,p.y);
        if(p.x<0||p.x>width||p.y<0||p.y>height||Math.random()<.005) seed(p);
      }
      c.stroke();
    }
  }
  function resize() {
    width=canvas.clientWidth; height=canvas.clientHeight;
    const scale=Math.min(devicePixelRatio||1,1.5);
    canvas.width=width*scale; canvas.height=height*scale; ctx!.setTransform(scale,0,0,scale,0,0);
    dots.forEach(seed);
    for(let i=0;i<24;i++) paint();
  }
  function frame(t:number) {
    if (t-last>=32) { paint(); last=t; }
    raf=requestAnimationFrame(frame);
  }
  function update() {
    cancelAnimationFrame(raf);
    document.body.classList.toggle('nx-running',!paused&&!document.hidden);
    control.textContent=paused?'Activar fondo':'Pausar fondo';
    if(!paused&&!document.hidden) raf=requestAnimationFrame(frame);
  }
  control.hidden=false; control.onclick=()=>{paused=!paused;update()};
  reduced.onchange=()=>{paused=reduced.matches;update()};
  document.addEventListener('visibilitychange',update);
  addEventListener('pointermove',e=>{if(!paused){cursor.x=e.clientX;cursor.y=e.clientY}});
  addEventListener('resize',resize); resize(); update();
  void loadFlow().then(result=>{
    engine=result.engine;
    document.getElementById('engine')!.textContent=result.mode==='wasm'?'Motor local / Rust + WASM':'Motor local / JavaScript';
  });
}
