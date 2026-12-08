# Cola multi-repositorio · 2026-12-08

Repos activos inventariados: **33** · unidades en cola: **76** · tope diario: **3**

## Turno de hoy (maximo 3, ritmo calmado)

**Elevacion de seguridad:** el script ordena por edad y dejo el PR #68 en la posicion 29 de 76. Se eleva a mano al puesto 1 por severidad.

- [PR #68] JULIANJUAREZMX01/KYNYKOS_AI_Agent — Sentinel: Fix argument injection in git_operation (27 d, HIGH, `clean`, 4 archivos +111/-8) · https://github.com/JULIANJUAREZMX01/KYNYKOS_AI_Agent/pull/68
  - Decision: **corregir**. Falso positivo en `arg.startswith("-c")` que bloquea `git diff --cached`; faltan casos de bypass en las pruebas. Consolidar aqui y cerrar #49, #60, #62, #66.
- [PR #1] sistemascancunjefe-ai/asio-platform — Netlify Deploy Error: Missing "packageManager" Field in package.json (282 d, `clean`, 9 archivos +5,636/-14) · https://github.com/sistemascancunjefe-ai/asio-platform/pull/1
  - Decision: **posponer**. Diff inflado de 5,636 lineas para un arreglo de dos, con artefactos de `.netlify` y sitemap regenerado. Sin tocar desde el 1 de marzo.
- [PR #127] sistemascancunjefe-ai/MueveRepartoEnCancun- — Add comprehensive tests for session management (248 d, `dirty`, 1 archivo +177) · https://github.com/sistemascancunjefe-ai/MueveRepartoEnCancun-/pull/127
  - Decision: **corregir**. CodeQL, los cuatro analisis y `build-wasm` en verde, pero conflicto contra `main`. Rebase y reejecutar la suite.

**Fuera del turno:** `KYNYKOS_AI_Agent#43` sigue `dirty` desde el 20 de abril y sin un solo check corriendo, por eso no entra aunque el script lo propuso.

**Altas (48 h):** ninguna.

## Esperando turno (73)
- JULIANJUAREZMX01/MueveCancun #472 · [REPORTE] RUTA — Ruta 71 (239 d)
- JULIANJUAREZMX01/MueveCancun #481 · [REPORTE] COMENTARIO (238 d)
- JULIANJUAREZMX01/MueveCancun #491 · [REPORTE] COMENTARIO (236 d)
- sistemascancunjefe-ai/MueveRepartoEnCancun- #129 · Fix Render build failure by optimizing WASM setup (197 d)
