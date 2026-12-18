# Cola multi-repositorio · 2026-12-18

Repos activos inventariados: **33** · unidades en cola: **80** · tope diario: **3** · altas en 48 h: **1**

## Turno de hoy (3, revisado a mano — las tres son de seguridad)

1. **[PR #610] JULIANJUAREZMX01/MueveCancun** · build(deps): bump vite from 7.3.3 to 7.3.8 (1 d) · **🔒 SEGURIDAD · CVE CRÍTICO** · https://github.com/JULIANJUAREZMX01/MueveCancun/pull/610
   **ELEVADO POR SEGURIDAD (alta de ayer, sube al puesto 1).** Corrige `CVE-2026-140097` / `GHSA-p4f5-76q4-ffq7`, severidad **crítica**: el dev server de Vite expuesto a la red permite ejecución remota de código. Publicado el 16 dic; la alerta del repo entró el 17 dic y el rango vulnerable es `>=7.0.0, <7.3.8` — este PR deja exactamente 7.3.8, la primera versión parcheada. `clean` contra `main`, 2 archivos, +427/−153 (package.json + pnpm-lock). Rojos: `TS Unit Tests`, `Visual Audit`, `Functional Reality Gate`, `Astro Config Integrity`, `memoria` y `Neon Ephemeral Environment`; 8 checks cancelados. CodeQL, Lint, Data Validation y Rust WASM en verde. **Micro-decisión: corregir** (rebasar y poner los 6 gates en verde; no se mergea con rojo, y este bump no debe quedarse esperando por ser "solo dependencias").
2. **[PR #66] JULIANJUAREZMX01/KYNYKOS_AI_Agent** · 🛡️ Sentinel: [HIGH] Fix argument injection and path traversal in `git_operation` (39 d) · **🔒 SEGURIDAD** · https://github.com/JULIANJUAREZMX01/KYNYKOS_AI_Agent/pull/66
   **ELEVADO POR SEGURIDAD (día 18 consecutivo).** Cambio de criterio respecto de ayer: de los cuatro PRs que parchean el mismo `ToolExecutor._git_operation`, **#66 es el más completo** por el mismo radio (4 archivos, +114/−10, `clean`, `memoria` en verde): exige subcomando exacto con `shlex.split`, valida `repo_path` con `_is_safe_path` (path traversal) y bloquea `--upload-pack`, `--receive-pack`, `--exec-path`, `--config`, `-c` y `--output`. #68 (el de ayer) no trae `_is_safe_path` ni `--output`; #60 y #62 cubren menos. Delta pendiente en los cuatro: falta bloquear `--git-dir`, `--work-tree` y `-C`, que también sacan la operación de `repo_path`. **Micro-decisión: aprobar con parche** (mergear #66 añadiendo los tres flags faltantes y cerrar #60, #62 y #68 como duplicados).
3. **[PR #15] JULIANJUAREZMX01/cantabria-pms-demo** · chore(deps): bump astro from 7.4.2 to 7.4.13 (26 d) · **🔒 SEGURIDAD (remediación)** · https://github.com/JULIANJUAREZMX01/cantabria-pms-demo/pull/15
   **ELEVADO (remediación de alertas).** Cierra las dos alertas de astro del 14 nov (baja y media). `unstable`: `verify` (`astro check` con tipos estrictos) y `memoria` en rojo. 2 archivos, +1,263/−325. **Aviso:** este PR **no** toca la alerta **crítica** de vite del mismo repo (`>=8.3.0, <8.3.7`, parche 8.3.7, entró el 17 dic) y no existe PR para ella. **Micro-decisión: posponer** hasta que salga el bump de vite 8.3.7; si Dependabot no lo abre hoy, se abre con autorización y #15 pasa a segunda fila.

## Criterio de elevación aplicado hoy

El script sigue ordenando por edad (`edad * 2`) y con `per_page=20` en PRs. Hoy propuso `asio-platform#1`, `MueveReparto#127` y `KYNYKOS#43`: los tres son viejos, dos están en conflicto (`dirty`) y ninguno es de seguridad. Por eso el turno se reordena entero:
- #610 no entraba al top 3 por edad (1 d) y sube al puesto 1 por CVE crítico con RCE.
- #66 gana el puesto a #68: mismo parche, más cobertura, mismo tamaño.
- #15 se queda en el turno solo como remediación pendiente; su repo tiene una crítica abierta que este PR no cierra.
- `asio-platform#1` sigue fuera: 292 días, 18ª vez propuesto, 9 archivos y +5,636/−14. No es accionable hasta que el autor rehaga el diff mínimo.
- `MueveReparto#127` y `KYNYKOS#43` salen del turno: ambos `dirty` contra `main`, sin valor de seguridad.

## Seguridad pendiente sin PR (no entra al tope, pero se vigila)

- **cantabria-pms-demo · vite crítico** (`GHSA-p4f5-76q4-ffq7`, rango `>=8.3.0, <8.3.7`): sin PR. Es el mismo CVE del #610 de MueveCancun.
- **KYNYKOS_AI_Agent · 20 alertas abiertas**, incluida **crítica de Pillow** (`GHSA-5x8w-8jj5-q52h`) y 5 altas de Pillow: sin PR. Requiere bump de Pillow, no hay trabajo abierto.
- **MueveCancun · 20 alertas abiertas**: 11 de `tar` (altas), `cross-spawn` y `glob` altas, `css-what` medias.

## Altas en 48 h (1)

- JULIANJUAREZMX01/MueveCancun PR #610 · build(deps): bump vite from 7.3.3 to 7.3.8 (17 dic)

## Esperando turno (77)
- sistemascancunjefe-ai/asio-platform #1 · Netlify Deploy Error: Missing "packageManager" Field in package.json (292 d)
- sistemascancunjefe-ai/MueveRepartoEnCancun- #127 · 🧪 Add comprehensive tests for session management (258 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #43 · ⚡ Use asyncio.to_thread for explorer index saving (242 d)
- JULIANJUAREZMX01/MueveCancun #472 · [REPORTE] RUTA — Ruta 71 (249 d)
- JULIANJUAREZMX01/MueveCancun #481 · [REPORTE] COMENTARIO (248 d)
- JULIANJUAREZMX01/MueveCancun #491 · [REPORTE] COMENTARIO (246 d)
- sistemascancunjefe-ai/MueveRepartoEnCancun- #129 · Fix Render build failure by optimizing WASM setup (207 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #356 · 🛡️ Sentinel: Fix simulator backend URL validation and use timezone-awa (67 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #360 · 🛡️ Sentinel: Fix naive ISO timestamps and dictionary alert payloads (65 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #358 · 🛡️ Sentinel: Fix naive datetime.utcnow() usage in API event logging (65 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #369 · 🛡️ Sentinel: Fix backend URL scheme validation and update UTC alert ti (58 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #370 · 🛡️ Sentinel: Fix naive timestamp vulnerability in security alerts (57 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #377 · 🛡️ Sentinel: Fix naive UTC timestamp in embedded node telemetry sync (54 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #382 · 🛡️ Sentinel: Fix unhandled request.client null access in honeypot and (50 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #385 · 🛡️ Sentinel: Fix honeypot client host null dereference DoS risk (48 d)
