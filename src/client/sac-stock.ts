// Simulación local y secuencial. No representa un servicio de inventario.
export type Store = 'Aborol' | 'Aurora';
export type Result = 'accepted' | 'insufficient' | 'replay' | 'cancelled' | 'conflict' | 'invalid' | 'missing';
type Request = { id: string; store: Store; units: number; outcome: 'accepted' | 'insufficient'; cancelled: boolean };
export function createStock(capacity = 6) {
  if (!Number.isSafeInteger(capacity) || capacity < 0) throw Error('Capacidad inválida');
  let available = capacity;
  const requests = new Map<string, Request>();
  function reserve(id: string, store: Store, units: number): Result {
    if (!id || !['Aborol','Aurora'].includes(store) || !Number.isSafeInteger(units) || units <= 0) return 'invalid';
    const prior = requests.get(id);
    if (prior) return prior.units === units && prior.store === store ? 'replay' : 'conflict';
    const outcome = units <= available ? 'accepted' : 'insufficient';
    requests.set(id,{ id,store,units,outcome,cancelled:false });
    if (outcome === 'accepted') available -= units;
    return outcome;
  }
  function cancel(id: string): Result {
    const prior = requests.get(id);
    if (!prior || prior.outcome !== 'accepted') return 'missing';
    if (prior.cancelled) return 'replay';
    prior.cancelled = true;
    available += prior.units;
    return 'cancelled';
  }
  return { reserve, cancel, remaining: () => available };
}
