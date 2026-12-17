# Cola multi-repositorio · 2026-12-17

Repos activos inventariados: **33** · unidades en cola: **80** · tope diario: **3** · altas en 48 h: **4**

## Turno de hoy (3, revisado a mano)

1. **[PR #68] JULIANJUAREZMX01/KYNYKOS_AI_Agent** · 🛡️ Sentinel: Fix argument injection in `git_operation` (36 d) · **🔒 SEGURIDAD** · https://github.com/JULIANJUAREZMX01/KYNYKOS_AI_Agent/pull/68
   **ELEVADO POR SEGURIDAD (día 17).** El script no lo propone: el repo tiene 27 PRs abiertos y el inventario pide `per_page=20`, así que #68 no entra a la lista. `clean`, 4 archivos, +111/−8, 1 check en verde. Delta pendiente: `dangerous_flags` sigue sin `--git-dir`, `--work-tree`, `--output` ni `-C`. Los dos primeros permiten salirse de `repo_path`, `--output` escribe archivos arbitrarios y `-C` cambia el directorio de trabajo. **Duplicado:** #60 (8 nov, +102/−6) cubre el mismo `_git_operation`; integrar #68 y cerrar #60 como referencia.
2. **[PR #15] JULIANJUAREZMX01/cantabria-pms-demo** · chore(deps): bump astro from 7.4.2 to 7.4.13 (25 d) · **🔒 SEGURIDAD (remediación)** · https://github.com/JULIANJUAREZMX01/cantabria-pms-demo/pull/15
   **ELEVADO (remediación de alertas).** Cierra 2 alertas de Dependabot (astro, media y baja del 14 nov). Sigue en rojo `verify` (`astro check` con tipos estrictos) y `memoria` (el regex del guardián matchea `bot` en el changelog). 2 archivos, +1,263/−325.
3. **[PR #127] sistemascancunjefe-ai/MueveRepartoEnCancun-** · 🧪 Add comprehensive tests for session management (257 d) · https://github.com/sistemascancunjefe-ai/MueveRepartoEnCancun-/pull/127
   Entró en el ranking del script. `dirty`: conflicto contra `main`. 6 checks en verde, 1 archivo, +177. Solo tests: no desbloquea producto, pero es barato de rebasar.

## Criterio de elevación aplicado hoy

El script sigue ordenando por edad (`edad * 2`), sin peso de severidad y con `per_page=20` en PRs. Por eso:
- #68 quedó fuera del inventario y lo subí al puesto 1 (día 17 consecutivo).
- #15 quedó al fondo por edad (25 d) y lo subí por ser remediación de alertas abiertas.
- `asio-platform#1` sale del turno: 291 días, 17ª vez propuesto, 9 archivos y +5,636/−14. No es accionable hasta que el autor rehaga el diff mínimo.
- `MueveCancun#610` (alta de hoy, vite 7.3.3→7.3.8) no entra: 5 checks en rojo (TS Unit Tests, Visual Audit, Functional Reality Gate, Astro Config Integrity, memoria) más 8 cancelados.

## Altas en 48 h (4)

- JULIANJUAREZMX01/MueveCancun PR #610 · build(deps): bump vite from 7.3.3 to 7.3.8 (17 dic)
- JULIANJUAREZMX01/JULIANJUAREZMX01.github.io ISSUE #9 · Turno sentinel 2026-12-15 (15 dic)
- JULIANJUAREZMX01/KynicOS ISSUE #14 · Turno sentinel 2026-12-15 (15 dic)
- JULIANJUAREZMX01/sanaciones-cuanticas ISSUE #6 · Turno sentinel 2026-12-15 (15 dic)

## Esperando turno (77)
- sistemascancunjefe-ai/asio-platform #1 · Netlify Deploy Error: Missing "packageManager" Field in package.json (291 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #43 · ⚡ Use asyncio.to_thread for explorer index saving (241 d)
- JULIANJUAREZMX01/MueveCancun #472 · [REPORTE] RUTA — Ruta 71 (248 d)
- JULIANJUAREZMX01/MueveCancun #481 · [REPORTE] COMENTARIO (247 d)
- JULIANJUAREZMX01/MueveCancun #491 · [REPORTE] COMENTARIO (245 d)
- sistemascancunjefe-ai/MueveRepartoEnCancun- #129 · Fix Render build failure by optimizing WASM setup (206 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #356 · 🛡️ Sentinel: Fix simulator backend URL validation and use timezone-awa (66 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #360 · 🛡️ Sentinel: Fix naive ISO timestamps and dictionary alert payloads (64 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #358 · 🛡️ Sentinel: Fix naive datetime.utcnow() usage in API event logging (64 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #369 · 🛡️ Sentinel: Fix backend URL scheme validation and update UTC alert ti (57 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #370 · 🛡️ Sentinel: Fix naive timestamp vulnerability in security alerts (56 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #377 · 🛡️ Sentinel: Fix naive UTC timestamp in embedded node telemetry sync (53 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #382 · 🛡️ Sentinel: Fix unhandled request.client null access in honeypot and  (49 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #385 · 🛡️ Sentinel: Fix honeypot client host null dereference DoS risk (47 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #355 · 🛡️ ATLATL-ORDNANCE: Node-10 Embedded Defense Nodes & Hardware Shield (66 d)
