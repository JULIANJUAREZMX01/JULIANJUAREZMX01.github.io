export type Flow = {
  flow_x(x: number, y: number, p: number): number;
  flow_y(x: number, y: number, p: number): number;
};
export const jsFlow: Flow = {
  flow_x: (x,y,p) => (y-.5)*.003+(p-.5)*.0004-(x-.5)*.00012,
  flow_y: (x,y,p) => (.5-x)*.003+(p-.5)*.00036-(y-.5)*.00012,
};

// Generado únicamente con scripts/build-nexus-wasm.mjs.
export const WASM_B64 = "AGFzbQEAAAABCAFgA3x8fAF8AwMCAAAFAwEAEAccAwZtZW1vcnkCAAZmbG93X3gAAAZmbG93X3kAAQqPAQJGACABRAAAAAAAAOC/oET6fmq8dJNoP6IgAkQAAAAAAADgv6BELUMc6+I2Oj+ioCAARAAAAAAAAOC/oERpHVVNEHUfv6KgC0YARAAAAAAAAOA/IAChRPp+arx0k2g/oiACRAAAAAAAAOC/oEQP1v85zJc3P6KgIAFEAAAAAAAA4L+gRGkdVU0QdR+/oqALACQEbmFtZQAKCWZsb3cud2FzbQERAgAGZmxvd194AQZmbG93X3kAPglwcm9kdWNlcnMBDHByb2Nlc3NlZC1ieQEFcnVzdGMeMS4xMDEuMCAoNGZlODNkODM3IDIwMjYtMTItMjIpAJQBD3RhcmdldF9mZWF0dXJlcwgrC2J1bGstbWVtb3J5Kw9idWxrLW1lbW9yeS1vcHQrFmNhbGwtaW5kaXJlY3Qtb3ZlcmxvbmcrCm11bHRpdmFsdWUrD211dGFibGUtZ2xvYmFscysTbm9udHJhcHBpbmctZnB0b2ludCsPcmVmZXJlbmNlLXR5cGVzKwhzaWduLWV4dA==";

type Instantiate = (bytes: ArrayBuffer) => Promise<WebAssembly.WebAssemblyInstantiatedSource>;
export async function loadFlow(instantiate: Instantiate = bytes => WebAssembly.instantiate(bytes)):
  Promise<{ engine: Flow; mode: 'wasm' | 'js' }> {
  try {
    const bytes = Uint8Array.from(atob(WASM_B64), c => c.charCodeAt(0));
    const { instance } = await instantiate(bytes.buffer);
    const exports = instance.exports;
    if (typeof exports.flow_x !== 'function' || typeof exports.flow_y !== 'function') throw Error('ABI');
    const engine = exports as unknown as Flow;
    for (const [x,y,p] of [[0,0,0],[.2,.7,.5],[1,1,1],[.5,.5,.5]]) {
      for (const f of ['flow_x','flow_y'] as const) {
        const result = engine[f](x,y,p);
        if (!Number.isFinite(result) || Math.abs(result-jsFlow[f](x,y,p)) > 1e-12) throw Error('equivalencia');
      }
    }
    return { engine, mode: 'wasm' };
  } catch {
    return { engine: jsFlow, mode: 'js' };
  }
}
