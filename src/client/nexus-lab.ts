import { createStock } from './sac-stock';
import { startFlow } from './nexus-flow';
const root=document.querySelector<HTMLElement>('.nx')!;
const all=(selector:string)=>Array.from(root.querySelectorAll<HTMLElement>(selector));
const cases=all('[data-case]'), pages=all('[data-page]');
let current=cases[0].id;
function view() {
  const id=location.hash.slice(1);
  if(cases.some(c=>c.id===id)) current=id;
  const page=pages.find(p=>p.id===id)??pages[0];
  for(const p of pages) p.hidden=p!==page;
  for(const c of cases) c.hidden=c.id!==current;
  for(const a of all('[data-pick],[data-view]')) {
    if(a.dataset.pick===current||a.dataset.view===page.id) a.setAttribute('aria-current','true');
    else a.removeAttribute('aria-current');
  }
  root.querySelector<HTMLAnchorElement>('[data-view="mapa"]')!.hash=current;
  window.scrollTo({top:0,behavior:'instant'});
}
root.classList.add('enhanced');
root.addEventListener('click',event=>{
  const link=(event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if(!link||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey) return;
  event.preventDefault();
  if(location.hash!==link.hash) history.pushState(null,'',link.hash);
  view();
  if(link.dataset.pick && matchMedia('(max-width:940px)').matches)
    document.getElementById(current)?.scrollIntoView({block:'nearest',behavior:'instant'});
  if(link.hash==='#sac') root.querySelector<HTMLElement>('[data-view="sac"]')!.focus();
});
window.addEventListener('popstate',view); window.addEventListener('hashchange',view); view();
const historyList=document.querySelector('#history')!, names=['Aborol','Aurora'];
let stock=createStock();
for(const btn of root.querySelectorAll<HTMLButtonElement>('[data-act]')) {
  btn.disabled=false;
  btn.onclick=()=>{
    const act=btn.dataset.act!;
    let text='Prueba reiniciada. Ambas tiendas pueden reservar.';
    if(act==='reset') { stock=createStock(); historyList.replaceChildren(); }
    else {
      const id=act.slice(-1), name=names[+id], units=4-Number(id);
      const outcome=act.startsWith('cancel')?stock.cancel(id):stock.reserve(id,id==='0'?'Aborol':'Aurora',units);
      const message={accepted:'reserva aceptada',insufficient:'faltan piezas para completar el pedido',replay:'solicitud repetida, sin cambios',cancelled:'reserva cancelada y piezas devueltas',missing:'sin reserva que cancelar',invalid:'cantidad inválida',conflict:'folio usado'};
      text=name+' · '+units+' piezas · '+message[outcome]+'.';
      const row=document.createElement('li'); row.textContent=text+' Quedan '+stock.remaining()+'.'; historyList.prepend(row);
      if(historyList.children.length>12) historyList.lastElementChild?.remove();
    }
    document.querySelector('#feedback')!.textContent=text;
    document.querySelector('#qty')!.textContent=String(stock.remaining());
    all('.pieces i').forEach((piece,i)=>piece.classList.toggle('used',i>=stock.remaining()));
  };
}
startFlow(document.querySelector('#flow')!,document.querySelector('#motion')!);
