import { jsFlow, loadFlow } from './nexus-vector';

const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-nx-button]')];
const panels = [...document.querySelectorAll<HTMLElement>('[data-nx-panel]')];
function select(id: string) {
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.nxButton === id));
  for (const panel of panels) panel.hidden = panel.dataset.nxPanel !== id;
}
if (buttons.length) {
  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.nxButton!)));
  select(buttons[0].dataset.nxButton!);
}

const canvas = document.querySelector<HTMLCanvasElement>('#nx-flow');
const ctx = canvas?.getContext('2d');
if (canvas && ctx) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let engine = jsFlow;
  void loadFlow().then(result => {
    engine = result.engine;
    const label = document.querySelector<HTMLElement>('#nx-engine');
    if (label) label.textContent = result.mode === 'wasm'
      ? 'Motor visual: Rust compilado a WASM · local'
      : 'Motor visual: JavaScript · fallback local';
  });
  const particles = Array.from({ length: 88 }, () => ({ x: Math.random(), y: Math.random() }));
  let width = 1, height = 1, frame = 0, previous = 0;
  function resize() {
    const bounds = canvas!.getBoundingClientRect();
    width = Math.max(bounds.width, 1); height = Math.max(bounds.height, 1);
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas!.width = Math.round(width*dpr); canvas!.height = Math.round(height*dpr);
    ctx!.setTransform(dpr,0,0,dpr,0,0);
  }
  function paint(time: number, move: boolean) {
    ctx!.clearRect(0,0,width,height);
    const phase = (Math.sin(time/3100)+1)/2;
    for (const [i,p] of particles.entries()) {
      const x = p.x, y = p.y;
      if (move) {
        p.x = (x + engine.flow_x(x,y,phase)+1)%1;
        p.y = (y + engine.flow_y(x,y,phase)+1)%1;
      }
      ctx!.fillStyle = i%3 ? '#68f6de' : '#f0c45d';
      ctx!.fillRect(p.x*width,p.y*height,i%3 ? 2 : 4,2);
    }
  }
  function tick(time: number) {
    if (document.hidden || reduced.matches) return;
    if (time-previous >= 32) { paint(time,true); previous=time; }
    frame=requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    if (!document.hidden && !reduced.matches) frame=requestAnimationFrame(tick);
    else paint(previous,false);
  }
  function resized() { resize(); paint(previous,false); }
  resized();
  window.addEventListener('resize',resized,{ passive:true });
  document.addEventListener('visibilitychange',update);
  reduced.addEventListener('change',update);
  update();
}
