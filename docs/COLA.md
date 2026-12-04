# Cola multi-repositorio · 2026-12-04

Repos activos inventariados: **33** · unidades en cola: **71** · tope diario: **3**

## Elevación de seguridad
El script ordena por edad (`peso = edad*2`), así que la seguridad vuelve a caer al fondo.
Hoy además ni siquiera entra a la lista: `KYNYKOS_AI_Agent` tiene 27 PRs abiertos y el script pide `per_page=20`, así que `#68` queda fuera de la paginación. Se eleva a mano al puesto 1 por severidad.

- `KYNYKOS_AI_Agent#68` · HIGH · inyección de argumentos en `git_operation` · `clean` · único check `memoria` en verde
- `cantabria-pms-demo#15` · remediación de 2 alertas Dependabot (`astro` 7.4.2 → 7.4.13) · `unstable`, falla `verify` en `astro check`

## Turno de hoy (máximo 3, ritmo calmado)
- [PR #68] JULIANJUAREZMX01/KYNYKOS_AI_Agent — 🛡️ Sentinel: Fix argument injection in git_operation (23 d) · https://github.com/JULIANJUAREZMX01/KYNYKOS_AI_Agent/pull/68
- [PR #15] JULIANJUAREZMX01/cantabria-pms-demo — chore(deps): bump astro from 7.4.2 to 7.4.13 (12 d) · https://github.com/JULIANJUAREZMX01/cantabria-pms-demo/pull/15
- [PR #127] sistemascancunjefe-ai/MueveRepartoEnCancun- — 🧪 [testing improvement] Add comprehensive tests for session management (244 d) · https://github.com/sistemascancunjefe-ai/MueveRepartoEnCancun-/pull/127

## Micro-decisión por unidad
- `#68` → **Corregir.** Falso positivo: `arg.startswith("-c")` también bloquea `git diff --cached`. Faltan casos de bypass en las pruebas. Consolidar aquí y cerrar `#49`, `#60`, `#62`, `#66` (mismo defecto).
- `#15` → **Corregir.** `verify` falla en `astro check` con TypeScript estricto. No se mergea así. El check `memoria` falla por el regex del guardián que matchea `bot`, bug de proceso que afecta a todo PR de Dependabot.
- `#127` → **Corregir.** `dirty`: conflicto contra `main`, sin tocar desde abril. Rebase y reejecutar la suite.

## Fuera de turno
- `asio-platform#1` · pospuesto por novena vez · +5,636/−14 en 9 archivos para un arreglo de dos líneas.
- `KYNYKOS_AI_Agent#43` · `dirty` desde abril, sin un solo check corriendo.

## Altas (48 h)
Ninguna: 0 PRs y 0 issues creados en las dos cuentas desde el 2 de diciembre.

## Esperando turno (68)
- JULIANJUAREZMX01/MueveCancun #472 · [REPORTE] RUTA — Ruta 71 (235 d)
- JULIANJUAREZMX01/MueveCancun #481 · [REPORTE] COMENTARIO (234 d)
- JULIANJUAREZMX01/MueveCancun #491 · [REPORTE] COMENTARIO (232 d)
- sistemascancunjefe-ai/MueveRepartoEnCancun- #129 · Fix Render build failure by optimizing WASM setup (193 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #356 · 🛡️ Sentinel: Fix simulator backend URL validation and use timezone-awa (53 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #360 · 🛡️ Sentinel: Fix naive ISO timestamps and dictionary alert payloads (51 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #358 · 🛡️ Sentinel: Fix naive datetime.utcnow() usage in API event logging (51 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #369 · 🛡️ Sentinel: Fix backend URL scheme validation and update UTC alert ti (44 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #370 · 🛡️ Sentinel: Fix naive timestamp vulnerability in security alerts (43 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #377 · 🛡️ Sentinel: Fix naive UTC timestamp in embedded node telemetry sync (40 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #382 · 🛡️ Sentinel: Fix unhandled request.client null access in honeypot and  (36 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #385 · 🛡️ Sentinel: Fix honeypot client host null dereference DoS risk (34 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #355 · 🛡️ ATLATL-ORDNANCE: Node-10 Embedded Defense Nodes & Hardware Shield (53 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #357 · Implement Node-10 Embedded Defense & SAC_OS Tactical UI Integration (52 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #359 · feat(atlatl): implement Node-10 embedded defense nodes and telemetry s (51 d)
