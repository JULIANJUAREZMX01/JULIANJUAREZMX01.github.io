# Cola multi-repositorio · 2026-12-16

Repos activos inventariados: **33** · unidades en cola: **79** · tope diario: **3** · altas en 48 h: **0**

## Turno de hoy (3, revisado a mano)

1. **[PR #68] JULIANJUAREZMX01/KYNYKOS_AI_Agent** — 🛡️ Sentinel: Fix argument injection in `git_operation` (35 d) · https://github.com/JULIANJUAREZMX01/KYNYKOS_AI_Agent/pull/68
   **ELEVADO POR SEGURIDAD.** El script no lo propuso: el repo tiene 27 PRs abiertos y el inventario pide `per_page=20`, así que #68 ni entra a la lista. Riesgo alto real (inyección de opciones en la CLI de git). `clean`, 4 archivos, +111/−8. Delta pendiente: `--git-dir`, `--work-tree`, `--output` y `-C` fuera de `dangerous_flags`.
2. **[PR #15] JULIANJUAREZMX01/cantabria-pms-demo** — chore(deps): bump astro from 7.4.2 to 7.4.13 (24 d) · https://github.com/JULIANJUAREZMX01/cantabria-pms-demo/pull/15
   **ELEVADO (remediación).** Cierra 2 alertas de Dependabot (astro media y baja del 14 nov). `verify` falla en `astro check` por tipos estrictos y `memoria` falla por el regex del guardián que matchea `bot`.
3. **[PR #127] sistemascancunjefe-ai/MueveRepartoEnCancun-** — 🧪 Add comprehensive tests for session management (256 d) · https://github.com/sistemascancunjefe-ai/MueveRepartoEnCancun-/pull/127
   Entró en el ranking del script. `dirty`: conflicto contra `main`. CodeQL y `build-wasm` en verde, 1 archivo, +177.

## Criterio de elevación aplicado hoy

El script sigue ordenando por edad (`edad * 2`), sin peso de severidad y con `per_page=20` en PRs. Por eso:
- #68 quedó fuera del inventario y lo subí al puesto 1 (día 16 consecutivo).
- #15 quedó al fondo por edad (24 d) y lo subí por ser remediación de alertas abiertas.
- `asio-platform#1` sale del turno: 290 días, 16ª vez propuesto, y no es accionable por mí hasta que el autor rehaga el diff mínimo.

## Fuera de turno

- `sistemascancunjefe-ai/asio-platform#1` · 290 d · diff de +5,636/−14 para un arreglo de un campo `packageManager`, con artefactos de `.netlify`. Estacionado hasta que se rehaga.
- `JULIANJUAREZMX01/KYNYKOS_AI_Agent#43` · 240 d · `dirty` desde el 20 de abril y sin un check corriendo. El script lo puso tercero; lo saqué.
- `JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps` · 12 PRs Sentinel abiertos, de 42 a 66 días sin revisar.

## Seguridad del portafolio (JULIANJUAREZMX01.github.io)

4 alertas abiertas de Dependabot: 2 nuevas de `css-what` 7.0.0 (medias, GHSA-4x64-245j-54h4 y GHSA-9j36-46c5-8qff, parche en 8.1.0, del 15 dic) y 2 de `astro` 7.4.3 (media GHSA-r3h5-4585-7x3w y baja GHSA-mh32-jxcr-mh9f, del 14 nov). Sin tocar: no hay PR de remediación y mergear requiere autorización.

## Esperando turno (76)
- JULIANJUAREZMX01/MueveCancun #472 · [REPORTE] RUTA — Ruta 71 (247 d)
- JULIANJUAREZMX01/MueveCancun #481 · [REPORTE] COMENTARIO (246 d)
- JULIANJUAREZMX01/MueveCancun #491 · [REPORTE] COMENTARIO (244 d)
- sistemascancunjefe-ai/MueveRepartoEnCancun- #129 · Fix Render build failure by optimizing WASM setup (205 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #356 · 🛡️ Sentinel: Fix simulator backend URL validation and use timezone-awa (65 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #360 · 🛡️ Sentinel: Fix naive ISO timestamps and dictionary alert payloads (63 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #358 · 🛡️ Sentinel: Fix naive datetime.utcnow() usage in API event logging (63 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #369 · 🛡️ Sentinel: Fix backend URL scheme validation and update UTC alert ti (56 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #370 · 🛡️ Sentinel: Fix naive timestamp vulnerability in security alerts (55 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #377 · 🛡️ Sentinel: Fix naive UTC timestamp in embedded node telemetry sync (52 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #382 · 🛡️ Sentinel: Fix unhandled request.client null access in honeypot and  (48 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #385 · 🛡️ Sentinel: Fix honeypot client host null dereference DoS risk (46 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #355 · 🛡️ ATLATL-ORDNANCE: Node-10 Embedded Defense Nodes & Hardware Shield (65 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #357 · Implement Node-10 Embedded Defense & SAC_OS Tactical UI Integration (64 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #359 · feat(atlatl): implement Node-10 embedded defense nodes and telemetry s (63 d)
