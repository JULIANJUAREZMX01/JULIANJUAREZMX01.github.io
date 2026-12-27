// Reproduce el binario Rust incluido en el módulo TypeScript sin generar artefactos publicados adicionales.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const version = spawnSync('rustc', ['--version'], { encoding:'utf8' });
assert.equal(version.status, 0, 'rustc no disponible o no ejecutable');
assert.match(version.stdout, /^rustc 1\.101\.0\b/, 'usar toolchain fijado Rust 1.101.0');
const dir = mkdtempSync(join(tmpdir(),'nexus-wasm-'));
try {
  const out = join(dir,'flow.wasm');
  const args = ['--edition=2021','--target','wasm32-unknown-unknown','--crate-type','cdylib',
    '-C','opt-level=3','-C','panic=abort','src/wasm/flow.rs','-o',out];
  const compile = spawnSync('rustc',args,{stdio:'inherit'});
  assert.equal(compile.status,0,'compilación Rust fallida');
  const expected = readFileSync('src/client/nexus-vector.ts','utf8').match(/WASM_B64 = "([^"]+)"/)?.[1];
  assert.ok(expected,'No hay WASM embebido');
  assert.equal(readFileSync(out).toString('base64'),expected,'binario difiere del publicado');
  console.log('Rust reproducido byte a byte.');
} finally { rmSync(dir,{recursive:true,force:true}); }
