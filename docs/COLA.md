# Cola multi-repositorio · 2026-12-07

Repos activos inventariados: **33** · unidades en cola: **73** · tope diario: **3**

## Turno de hoy (máximo 3, ritmo calmado)

1. **[PR #68] JULIANJUAREZMX01/KYNYKOS_AI_Agent** — 🛡️ Sentinel: Fix argument injection in `git_operation` (26 d) · elevado por severidad · https://github.com/JULIANJUAREZMX01/KYNYKOS_AI_Agent/pull/68
2. **[PR #1] sistemascancunjefe-ai/asio-platform** — Netlify Deploy Error: Missing `packageManager` (281 d) · https://github.com/sistemascancunjefe-ai/asio-platform/pull/1
3. **[PR #127] sistemascancunjefe-ai/MueveRepartoEnCancun-** — 🧪 tests for session management (247 d) · https://github.com/sistemascancunjefe-ai/MueveRepartoEnCancun-/pull/127

### Elevación de seguridad (explícita)

`scripts/cola.py` ordena por edad y no tiene criterio de severidad: dejó el PR #68 en la posición 29 de 73. Se subió a mano al puesto 1.

### Verificación por API (2026-12-07)

- `#68` · `clean`, 1 commit, +111/−8, 4 archivos, único check `memoria` en verde. Sin suite real. Mismo defecto abierto también en #49, #60, #62 y #66: consolidar en #68.
- `asio-platform#1` · `clean`, +5,636/−14 en 9 archivos para un arreglo declarado de un campo. Diff inflado, sin tocar desde el 1 de marzo.
- `MueveReparto#127` · `dirty`, conflicto contra `main`. CodeQL y `build-wasm` en verde.
- `KYNYKOS_AI_Agent#43` · `dirty` desde el 20 de abril, sin checks. Fuera del turno.
- Dependabot portafolio: **2 alertas abiertas** (1 media, `astro` / `_image`; 1 baja, XSS en etiquetas dinámicas).

### Altas (48 h)

- `MueveCancun#609` · build(deps): update `geo` 0.33 → 0.34 en `/rust` (2026-12-07, Dependabot)
- `cantabria-pms-demo#18` · chore(deps): bump `actions/setup-node` 7.1.0 → 7.2.0 (2026-12-06, Dependabot)

Ninguna entra al turno: ambas son bumps triviales y el tope es 3.

## Esperando turno (70)

- JULIANJUAREZMX01/KYNYKOS_AI_Agent #43 · ⚡ Use asyncio.to_thread for explorer index saving (231 d)
- JULIANJUAREZMX01/MueveCancun #472 · [REPORTE] RUTA — Ruta 71 (238 d)
- JULIANJUAREZMX01/MueveCancun #481 · [REPORTE] COMENTARIO (237 d)
- JULIANJUAREZMX01/MueveCancun #491 · [REPORTE] COMENTARIO (235 d)
- sistemascancunjefe-ai/MueveRepartoEnCancun- #129 · Fix Render build failure by optimizing WASM setup (196 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #356 · 🛡️ Sentinel: Fix simulator backend URL validation and use timezone-awa (56 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #360 · 🛡️ Sentinel: Fix naive ISO timestamps and dictionary alert payloads (54 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #358 · 🛡️ Sentinel: Fix naive datetime.utcnow() usage in API event logging (54 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #369 · 🛡️ Sentinel: Fix backend URL scheme validation and update UTC alert ti (47 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #370 · 🛡️ Sentinel: Fix naive timestamp vulnerability in security alerts (46 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #377 · 🛡️ Sentinel: Fix naive UTC timestamp in embedded node telemetry sync (43 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #382 · 🛡️ Sentinel: Fix unhandled request.client null access in honeypot and  (39 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #385 · 🛡️ Sentinel: Fix honeypot client host null dereference DoS risk (37 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #355 · 🛡️ ATLATL-ORDNANCE: Node-10 Embedded Defense Nodes & Hardware Shield (56 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #357 · Implement Node-10 Embedded Defense & SAC_OS Tactical UI Integration (55 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #359 · feat(atlatl): implement Node-10 embedded defense nodes and telemetry s (54 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #362 · 🛡️ Sentinel: Harden API timestamps & subprocess validation (53 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #361 · feat(defense): add Node-10 embedded defense and telemetry sync (53 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #363 · Implement Node-10 Embedded Defense Node and Sync Endpoint (52 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #364 · 🛡️ Sentinel: [HIGH] Harden API against non-finite float injection and  (51 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #366 · feat: Decentralized Embedded Defense Nodes & SAC_OS Tactical UI Integr (50 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #367 · 🛡️ Sentinel: Enforce timezone-aware ISO8601 UTC timestamps in API aler (49 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #60 · 🛡️ Sentinel: Fix subcommand bypass and flag injection in git_operation (29 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #62 · 🛡️ Sentinel: [HIGH] Fix argument injection and path traversal in git_o (28 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #66 · 🛡️ Sentinel: [HIGH] Fix argument injection and path traversal in git_o (27 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #371 · feat: Implement Node-10 Embedded Defense Node and API sync (46 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #373 · Implement Node-10 Embedded Defense Nodes and Telemetry Sync API (45 d)
- JULIANJUAREZMX01/cantabria-pms-demo #10 · chore(deps-dev): bump @types/node from 26.6.5 to 26.6.6 (36 d)
- JULIANJUAREZMX01/JULIANJUAREZMX01.github.io #2 · docs(agentes): migración de Jules y bucle de entrenamiento KynicOS (34 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #387 · 🛡️ Sentinel: [HIGH] Harden simulate_start against Subprocess URL Injec (34 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #50 · ⚡ Bolt: pre-compile regexes in concierge loop skill routing (33 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #49 · 🛡️ Sentinel: [HIGH] Harden git_operation and remove shell=True in self (33 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #52 · ⚡ Bolt: optimize transport query keyword matching in mueve_cancun (32 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #51 · 🎨 Palette: keyboard tab navigation & roving tabindex (32 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #53 · 🎨 Palette: Accessible keyboard navigation and contrast polish for dash (31 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #56 · ⚡ Bolt: optimize transport query keyword matching in mueve_cancun (30 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #55 · 🎨 Palette: Implement arrow-key keyboard navigation for dashboard tabs (30 d)
- JULIANJUAREZMX01/cantabria-pms-demo #11 · chore(deps): bump actions/checkout from 4 to 7 (29 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #59 · 🎨 Palette: Accessible tab keyboard navigation and sessions refresh (29 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #58 · ⚡ Bolt: optimize transport query keyword matching in mueve_cancun (29 d)
- JULIANJUAREZMX01/MueveCancun #606 · build(deps-dev): bump jsdom from 29.1.1 to 31.0.0 (28 d)
- JULIANJUAREZMX01/MueveCancun #605 · build(deps): bump @mlc-ai/web-llm from 0.2.84 to 0.2.87 (28 d)
- JULIANJUAREZMX01/MueveCancun #604 · build(deps): bump the astro group with 6 updates (28 d)
- JULIANJUAREZMX01/MueveCancun #603 · build(deps): bump the dev-tooling group with 5 updates (28 d)
- JULIANJUAREZMX01/MueveCancun #602 · build(deps): update rstar requirement from 0.13 to 0.14 in /rust-wasm (28 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #63 · ⚡ Bolt: optimize dashboard session listing by pruning files before dis (28 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #61 · 🎨 Palette: WAI-ARIA roving tabindex & arrow key navigation for dashboa (28 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #65 · ⚡ Bolt: optimize session retrieval in dashboard API (27 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #64 · 🎨 Palette: keyboard tab navigation & roving tabindex (27 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #69 · 🎨 Palette: Add keyboard navigation and roving tabindex to dashboard ta (26 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #67 · ⚡ Bolt: optimize JSONL session reading in dashboard (26 d)
- JULIANJUAREZMX01/MueveCancun #608 · build(deps): bump astro from 6.4.4 to 7.4.7 (24 d)
- JULIANJUAREZMX01/MueveCancun #607 · build(deps): bump @astrojs/node from 10.1.3 to 11.1.12 (24 d)
- JULIANJUAREZMX01/cantabria-pms-demo #17 · chore(deps): bump gsap from 3.15.0 to 3.15.1 (15 d)
- JULIANJUAREZMX01/cantabria-pms-demo #16 · chore(deps-dev): bump vitest from 5.0.5 to 5.1.1 (15 d)
- JULIANJUAREZMX01/cantabria-pms-demo #15 · chore(deps): bump astro from 7.4.2 to 7.4.13 (15 d)
- JULIANJUAREZMX01/JULIANJUAREZMX01.github.io #4 · Turno sentinel 2026-11-09 (28 d)
- JULIANJUAREZMX01/KynicOS #9 · Turno sentinel 2026-11-09 (28 d)
- JULIANJUAREZMX01/sanaciones-cuanticas #1 · Turno sentinel 2026-11-09 (28 d)
- JULIANJUAREZMX01/JULIANJUAREZMX01.github.io #5 · Turno sentinel 2026-11-16 (21 d)
- JULIANJUAREZMX01/KynicOS #10 · Turno sentinel 2026-11-16 (21 d)
- JULIANJUAREZMX01/sanaciones-cuanticas #2 · Turno sentinel 2026-11-16 (21 d)
- JULIANJUAREZMX01/cantabria-pms-demo #18 · chore(deps): bump actions/setup-node from 7.1.0 to 7.2.0 (1 d)
- JULIANJUAREZMX01/MueveCancun #609 · build(deps): update geo requirement from 0.33 to 0.34 in /rust-wasm (0 d)
- JULIANJUAREZMX01/JULIANJUAREZMX01.github.io #6 · Turno sentinel 2026-11-24 (13 d)
- JULIANJUAREZMX01/KynicOS #11 · Turno sentinel 2026-11-24 (13 d)
- JULIANJUAREZMX01/sanaciones-cuanticas #3 · Turno sentinel 2026-11-24 (13 d)
- JULIANJUAREZMX01/JULIANJUAREZMX01.github.io #7 · Turno sentinel 2026-12-01 (6 d)
- JULIANJUAREZMX01/KynicOS #12 · Turno sentinel 2026-12-01 (6 d)
- JULIANJUAREZMX01/sanaciones-cuanticas #4 · Turno sentinel 2026-12-01 (6 d)
