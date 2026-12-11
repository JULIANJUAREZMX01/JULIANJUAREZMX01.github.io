# Cola multi-repositorio · 2026-12-11

Repos activos inventariados: **33** · unidades en cola: **76** · tope diario: **3**

## Elevación por seguridad (explícita)

El script ordena por edad y volvió a dejar el PR #68 de `KYNYKOS_AI_Agent` en la posición 29 de 76.
Se sube a mano al **puesto 1** por severidad: es la única unidad del inventario con un HIGH de inyección
de argumentos ya parcheado, limpia y sin mergear. Día 13 de elevación manual.

## Turno de hoy (máximo 3)

### 1. PR #68 · JULIANJUAREZMX01/KYNYKOS_AI_Agent · 🔒 HIGH · CORREGIR (delta chico) y aprobar
https://github.com/JULIANJUAREZMX01/KYNYKOS_AI_Agent/pull/68

`Sentinel: Fix argument injection in git_operation`. 4 archivos, +111/−8, `mergeable_state: clean`,
único check `memoria` en verde, sin suite real. Sin commits desde el 11 de noviembre.

Estado verificado del diff: lista blanca del primer token con `shlex.split`, validación de `repo_path`
con `_is_safe_path()`, y bloqueo de `-c`, `--config-env`, `--upload-pack`, `--receive-pack`, `--exec-path`.

**Falta:** tres banderas ausentes de la lista negra, `--git-dir`, `--work-tree` y `--output`
(esta última permite escritura arbitraria de archivo vía `git diff --output=`). Son tres líneas y un test.

**Decisión:** corregir ese delta y mergear. El mismo defecto vive en #49, #60, #62 y #66: consolidar en #68
y cerrar los otros cuatro. Requiere autorización de Julián para el merge.

### 2. PR #127 · sistemascancunjefe-ai/MueveRepartoEnCancun- · CORREGIR
https://github.com/sistemascancunjefe-ai/MueveRepartoEnCancun-/pull/127

`Add comprehensive tests for session management`. 1 archivo, +177, sin tocar desde el 4 de abril.
GitHub lo da `dirty`: conflicto contra `main`.

**Decisión:** rebase y reejecutar la suite. Riesgo bajo, valor claro.

### 3. PR #1 · sistemascancunjefe-ai/asio-platform · POSPONER
https://github.com/sistemascancunjefe-ai/asio-platform/pull/1

`Netlify Deploy Error: Missing packageManager Field in package.json`. El arreglo declarado es un campo.
El diff real: **+5,636/−14 en 9 archivos**, con artefactos de `.netlify/` y sitemap regenerado.
Sin tocar desde el 1 de marzo.

**Decisión:** posponer, decimotercera vez por lo mismo. Que rehaga el diff mínimo y meta `.netlify/` al `.gitignore`.

## Fuera de turno

- `KYNYKOS_AI_Agent#43`: el script lo propuso tercero, pero está `dirty` desde el 20 de abril y no tiene un solo check corriendo.
- `Wasm-Kalpixk_IA_DevOps`: 13 PRs Sentinel abiertos, de 38 a 60 días sin revisar. Es el cúmulo real y no cabe en el tope de 3.
- Portafolio: 2 alertas de Dependabot abiertas de `astro` (1 media, 1 baja). Sin tocar.

## Esperando turno (73)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #43 · ⚡ Use asyncio.to_thread for explorer index saving (235 d)
- JULIANJUAREZMX01/MueveCancun #472 · [REPORTE] RUTA — Ruta 71 (242 d)
- JULIANJUAREZMX01/MueveCancun #481 · [REPORTE] COMENTARIO (241 d)
- JULIANJUAREZMX01/MueveCancun #491 · [REPORTE] COMENTARIO (239 d)
- sistemascancunjefe-ai/MueveRepartoEnCancun- #129 · Fix Render build failure by optimizing WASM setup (200 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #356 · 🛡️ Sentinel: Fix simulator backend URL validation and use timezone-awa (60 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #360 · 🛡️ Sentinel: Fix naive ISO timestamps and dictionary alert payloads (58 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #358 · 🛡️ Sentinel: Fix naive datetime.utcnow() usage in API event logging (58 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #369 · 🛡️ Sentinel: Fix backend URL scheme validation and update UTC alert ti (51 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #370 · 🛡️ Sentinel: Fix naive timestamp vulnerability in security alerts (50 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #377 · 🛡️ Sentinel: Fix naive UTC timestamp in embedded node telemetry sync (47 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #382 · 🛡️ Sentinel: Fix unhandled request.client null access in honeypot and  (43 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #385 · 🛡️ Sentinel: Fix honeypot client host null dereference DoS risk (41 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #355 · 🛡️ ATLATL-ORDNANCE: Node-10 Embedded Defense Nodes & Hardware Shield (60 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #357 · Implement Node-10 Embedded Defense & SAC_OS Tactical UI Integration (59 d)

Sin PRs abiertos ni merges. Solo lectura y este registro.
