# Cola multi-repositorio · 2026-12-23

Repos activos inventariados: **33** · unidades en cola: **83** (59 PRs, 24 issues) · tope diario: **3** · altas desde el turno anterior: **0 PRs, 0 issues**

## Turno de hoy (3, revisado a mano — las tres son de seguridad)

1. **[PR #610] JULIANJUAREZMX01/MueveCancun** · build(deps): bump vite from 7.3.3 to 7.3.8 (6 d) · **🔒 SEGURIDAD · CVE CRÍTICO** · https://github.com/JULIANJUAREZMX01/MueveCancun/pull/610
   **ELEVADO POR SEGURIDAD (día 21 consecutivo).** Corrige `CVE-2026-140097` / `GHSA-p4f5-76q4-ffq7`, severidad **crítica**: el dev server de Vite expuesto a la red permite ejecución remota de código (rango `>=7.0.0, <7.3.8`; este PR deja `^7.3.8`). `main` sigue en `vite ^7.1.1` → **vulnerable**. `clean` contra `main` (ahead 1, behind 0), 2 archivos, +427/−153. **Sin movimiento desde el 17 dic**: 1 commit, 13 checks en verde, **6 en rojo** (`TS Unit Tests`, `Visual Audit (4 viewports)`, `Functional Reality Gate`, `Astro Config Integrity`, `memoria`, `Neon Ephemeral Environment`) y 10 cancelados. **Micro-decisión: corregir** (rebasar y poner los 6 gates en verde; no se mergea en rojo y este bump no puede seguir esperando por ser "solo dependencias").

2. **[PR #66] JULIANJUAREZMX01/KYNYKOS_AI_Agent** · 🛡️ Sentinel: [HIGH] Fix argument injection and path traversal in `git_operation` (43 d) · **🔒 SEGURIDAD** · https://github.com/JULIANJUAREZMX01/KYNYKOS_AI_Agent/pull/66
   **ELEVADO POR SEGURIDAD (día 21 consecutivo).** Sigue siendo el parche más completo de los cuatro que tocan `ToolExecutor._git_operation`: exige subcomando exacto con `shlex.split`, valida `repo_path` con `_is_safe_path` y bloquea `--upload-pack`, `--receive-pack`, `--exec-path`, `--config`, `-c` y `--output`. 4 archivos, +114/−10, `clean`, `memoria` en verde. Sin movimiento desde el 10 nov. Delta verificado hoy en el diff: **falta bloquear `--git-dir`, `--work-tree` y `-C`**, que también sacan la operación de `repo_path`. **Micro-decisión: aprobar** con parche (mergear #66 añadiendo los tres flags faltantes y cerrar #60, #62 y #68 como duplicados).

3. **[PR #608] JULIANJUAREZMX01/MueveCancun** · build(deps): bump astro from 6.4.4 to 7.4.7 (40 d) · **🔒 SEGURIDAD · CVE CRÍTICO** · https://github.com/JULIANJUAREZMX01/MueveCancun/pull/608
   **ELEVADO POR SEGURIDAD (día 3 en turno).** `main` está en `astro ^6.4.4` y arrastra **2 alertas críticas** `GHSA-26w7-cxv4-gfx2` (RCE a través de la optimización de imágenes AVIF), abiertas desde el **9 sep** (105 d), con parche en **7.2.8** y sin ruta de parche en la rama 6.x: o se salta a 7.x o la alerta no se cierra. Este PR lleva a **^7.4.7** y sí la cierra, pero es **salto mayor 6→7**, 2 archivos, +979/−615, con **8 gates en rojo** (`Visual Audit`, `TS Unit Tests`, `Astro Config Integrity`, `Functional Reality Gate`, `Build estatico`, `memoria`, `Neon Ephemeral Environment`, `Lighthouse CI (Local build audit)`), 10 cancelados y 11 en verde. Sin movimiento desde el 13 nov. **Micro-decisión: corregir, con autorización de Julián para el salto mayor** (rebasar y verdes primero; el 6→7 no se mergea por iniciativa propia).

## Criterio de elevación aplicado hoy

El script sigue ordenando por edad (`edad * 2`) y con `per_page=20` en PRs. Volvió a proponer `asio-platform#1`, `MueveReparto#127` y `KYNYKOS#43`: ninguno es de seguridad y dos están en conflicto. Turno reordenado entero: se mantienen las tres unidades de seguridad, que no han tenido movimiento en 24 h.
- #610, #66 y #608 fuera del top 3 del script; los tres suben a mano por seguridad (CVE crítico, HIGH con parche listo, CVE crítico).
- `asio-platform#1` fuera: 297 días, 21ª vez propuesto, 9 archivos y +5,636/−14; no accionable hasta que el autor rehaga el diff mínimo.
- `MueveReparto#127` y `KYNYKOS#43` fuera: ambos `dirty` contra `main`, sin valor de seguridad.
- `cantabria #15` sigue pospuesto: solo cierra una alerta baja y una media; su crítica de vite sigue sin PR y #15 no la toca.
- `Wasm-Kalpixk_IA_DevOps` acumula 12 PRs Sentinel abiertos (63-72 d), ninguno toca la alerta crítica de vite; quedan fuera del tope.

## Seguridad pendiente sin PR (no entra al tope, pero se vigila)

- **Ola crítica de `vite` (`GHSA-p4f5-76q4-ffq7`, CVE-2026-140097)**: además de MueveCancun (#610), hay alertas críticas abiertas sin PR en **sanaciones-cuanticas** (nueva del 22 dic), **Wasm-Kalpixk_IA_DevOps** (3 alertas del 20-22 dic en `web/package.json`, `web/package-lock.json` y `web/pnpm-lock.yaml`), `muevecancun-pwa`, `MueveRepartoEnCancun-`, `EstanciaInfantilMisPekesCanc-n`, `JULIANJUAREZMX01.github.io`, `cantabria-pms-demo`, `Shop-Temu-Latam` y `astro-platform-starter`. En varios repos `vite` entra transitivo por `astro`: hace falta override a `>=7.3.8` (o `>=8.3.7` en la rama 8) o subir el árbol.
- **astro crítico (`GHSA-26w7-cxv4-gfx2`, RCE AVIF, parche 7.2.8)**: sin PR en `sanaciones-cuanticas`, `iDoctorByGoogleAIStudio`, `MueveRepartoEnCancun-`, `EstanciaInfantilMisPekesCanc-n`, `Shop-Temu-Latam` y `astro-platform-starter`; en MueveCancun lo cubre #608.
- **KYNYKOS_AI_Agent · 100 alertas abiertas**: 8 críticas, todas de **Pillow** (`GHSA-5x8w-8jj5-q52h`, `GHSA-332p-7hrc-92wf`, `GHSA-w889-685w-c8fh`, `GHSA-8g5g-8vmr-9782`; parche 13.0.0), 62 altas y 30 medias. Sin PR: requiere bump de Pillow a 13.0.0.
- **MueveCancun · 100 alertas abiertas**: 3 críticas (la de vite del #610 y las 2 de astro del #608), 51 altas (mayoría `tar`, más `cross-spawn`, `undici`, `follow-redirects`, `sharp`, `brace-expansion`), 36 medias y 10 bajas.
- **Wasm-Kalpixk_IA_DevOps · 100 alertas abiertas**: 8 críticas (3 de vite, `certifi`, 2 de `tinypool`, `anyio`, `vitest`), 21 altas, 37 medias y 34 bajas. Sin PR que las cierre.
- **cantabria-pms-demo · 6 alertas**: 1 crítica de vite (sin PR, transitiva por astro), 4 medias y 1 baja.

## Altas desde el turno anterior (0 PRs, 0 issues)

Sin PRs ni issues nuevos desde el 21 dic; siguen abiertos los tres issues de rutina «Turno sentinel 2026-12-21» en `JULIANJUAREZMX01.github.io` (#10), `KynicOS` (#15) y `sanaciones-cuanticas` (#7). Dependabot sumó una alerta crítica nueva de vite en `sanaciones-cuanticas` (22 dic). Cero cierres en las últimas 24 h.

## Esperando turno (80)
- sistemascancunjefe-ai/asio-platform #1 · Netlify Deploy Error: Missing "packageManager" Field in package.json (297 d)
- sistemascancunjefe-ai/MueveRepartoEnCancun- #127 · 🧪 [testing improvement] Add comprehensive tests for session management (263 d)
- JULIANJUAREZMX01/KYNYKOS_AI_Agent #43 · ⚡ Use asyncio.to_thread for explorer index saving (247 d)
- JULIANJUAREZMX01/MueveCancun #472 · [REPORTE] RUTA — Ruta 71 (254 d)
- JULIANJUAREZMX01/MueveCancun #481 · [REPORTE] COMENTARIO (253 d)
- JULIANJUAREZMX01/MueveCancun #491 · [REPORTE] COMENTARIO (251 d)
- sistemascancunjefe-ai/MueveRepartoEnCancun- #129 · Fix Render build failure by optimizing WASM setup (212 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #356 · 🛡️ Sentinel: Fix simulator backend URL validation and use timezone-awa (72 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #360 · 🛡️ Sentinel: Fix naive ISO timestamps and dictionary alert payloads (70 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #358 · 🛡️ Sentinel: Fix naive datetime.utcnow() usage in API event logging (70 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #369 · 🛡️ Sentinel: Fix backend URL scheme validation and update UTC alert ti (63 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #370 · 🛡️ Sentinel: Fix naive timestamp vulnerability in security alerts (62 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #377 · 🛡️ Sentinel: Fix naive UTC timestamp in embedded node telemetry sync (59 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #382 · 🛡️ Sentinel: Fix unhandled request.client null access in honeypot and  (55 d)
- JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps #385 · 🛡️ Sentinel: Fix honeypot client host null dereference DoS risk (53 d)
