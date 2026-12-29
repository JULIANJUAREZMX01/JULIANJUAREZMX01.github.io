import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { jsFlow, loadFlow, WASM_B64 } from '../src/client/nexus-vector.ts';

const bytes = Buffer.from(WASM_B64,'base64');
assert.equal(bytes.length,457);
assert.equal(createHash('sha256').update(bytes).digest('hex'),
  'e84048f416e56a97a6256f2f5d3c8a7794f487650068a6948886ed96adaceb63');
const actual = await loadFlow();
assert.equal(actual.mode,'wasm');
let seed = 1;
function random() { seed = (Math.imul(1664525,seed)+1013904223)>>>0; return seed/2**32; }
let error = 0;
for (let i=0;i<2000;i++) {
  const x=random(),y=random(),p=random();
  for (const f of ['flow_x','flow_y']) {
    const diff=Math.abs(actual.engine[f](x,y,p)-jsFlow[f](x,y,p));
    assert.ok(diff<=1e-12);
    error=Math.max(error,diff);
  }
}
const fallback=await loadFlow(async()=>{throw Error('WASM bloqueado');});
assert.equal(fallback.mode,'js'); assert.equal(fallback.engine,jsFlow);
const invalid=await loadFlow(async()=>({instance:{exports:{}},module:{}}));
assert.equal(invalid.engine,jsFlow);
console.log('WASM: 2,000 vectores / 4,000 comparaciones, error máximo',error,'; fallback verificado.');
