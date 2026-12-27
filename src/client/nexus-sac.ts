import { createStock, type Result, type Store } from './sac-stock';
const actions = [...document.querySelectorAll<HTMLButtonElement>('[data-sac]')];
const output = document.querySelector<HTMLOutputElement>('#sac-stock');
const log = document.querySelector<HTMLOListElement>('#sac-log');
if (output && log) {
  let stock = createStock();
  const cases: Record<string,[Store,number]> = { A:['Aborol',4], B:['Aurora',3], C:['Aurora',7] };
  const labels: Record<Result,string> = {
    accepted:'ACEPTADA', insufficient:'RECHAZADA · stock insuficiente', replay:'REPLAY · sin cambio',
    cancelled:'CANCELADA · reposición única', conflict:'CONFLICTO · ID ya utilizado', invalid:'INVÁLIDA', missing:'SIN RESERVA',
  };
  function write(message: string) {
    const row = document.createElement('li');
    row.textContent = message;
    log!.append(row);
    while (log!.children.length > 25) log!.firstElementChild?.remove();
    output!.value = String(stock.remaining());
  }
  for (const action of actions) {
    action.disabled = false;
    action.addEventListener('click', () => {
      const id = action.dataset.sac!;
      if (id === 'reset') {
        stock = createStock(); log.replaceChildren();
        write('Reiniciado · 6 piezas ficticias disponibles.'); return;
      }
      if (id.startsWith('cancel-')) {
        write(id + ' · ' + labels[stock.cancel(id.slice(7))] + ' · quedan ' + stock.remaining());
        return;
      }
      const scenario = cases[id];
      if (!scenario) return;
      write(id + ' · ' + labels[stock.reserve(id,...scenario)] + ' · quedan ' + stock.remaining());
    });
  }
}
