# Cola multi-repositorio · 2026-12-14

Repos activos inventariados: **33** · unidades en cola: **76** (58 PRs, 18 issues) · tope diario: **3**

Sin altas en las últimas 48 h: la unidad más reciente del inventario son los tres issues «Turno sentinel» del 8 de diciembre (6 días). El turno de hoy es backlog puro.

## Elevación por seguridad (explícita)

El PR #68 de `KYNYKOS_AI_Agent` no aparece ni en el fondo de la lista: queda **fuera de la paginación**.
El repo tiene **27 PRs abiertos** y `scripts/cola.py` pide `per_page=20`, así que el de seguridad nunca entra al inventario.
Se sube a mano al **puesto 1** por severidad: es el único HIGH de inyección de argumentos del portafolio que ya está parcheado, limpio y sin mergear. Día 14 de elevación manual.

## Turno de hoy (máximo 3)

### 1. PR #68 · JULIANJUAREZMX01/KYNYKOS_AI_Agent · 🔒 HIGH · CORREGIR (delta chico) y aprobar
https://github.com/JULIANJUAREZMX01/KYNYKOS_AI_Agent/pull/68

`Sentinel: Fix argument injection in git_operation`. 4 archivos, +111/−8, `mergeable_state: clean`,
único check `memoria` en verde, sin suite real. Sin commits desde el 11 de noviembre.

Estado verificado del diff: lista blanca del primer token con `shlex.split`, validación de `repo_path`
con `_is_safe_path()`, y bloqueo de `-c`, `--config-env`, `--upload-pack`, `--receive-pack`, `--exec-path`.

**Falta:** tres banderas ausentes de la lista negra: `--git-dir`, `--work-tree` y `--output`
(esta última permite escritura arbitraria de archivo vía `git diff --output=`). Son tres líneas y un test.

**Decisión:** corregir ese delta y mergear. El mismo defecto vive en #49, #60, #62 y #66: consolidar en #68
y cerrar los otros cuatro. Requiere autorización de Julián para el merge.

### 2. PR #127 · sistemascancunjefe-ai/MueveRepartoEnCancun- · CORREGIR
https://github.com/sistemascancunjefe-ai/MueveRepartoEnCancun-/pull/127

`Add comprehensive tests for session management`. 1 archivo, +177, sin tocar desde el 4 de abril.
Todos los checks en verde (CodeQL, los cuatro análisis y `build-wasm`), pero GitHub lo da `dirty`:
conflicto contra `main`.

**Decisión:** rebase y reejecutar la suite. Riesgo bajo, valor claro.

### 3. PR #1 · sistemascancunjefe-ai/asio-platform · POSPONER
https://github.com/sistemascancunjefe-ai/asio-platform/pull/1

`Netlify Deploy Error: Missing packageManager Field in package.json`. El arreglo declarado es un campo.
El diff real: **+5,636/−14 en 9 archivos**, con artefactos de `.netlify/` y sitemap regenerado.
Sin tocar desde el 1 de marzo.

**Decisión:** posponer, decimocuarta vez por lo mismo. Que rehaga el diff mínimo y meta `.netlify/` al `.gitignore`.

## Fuera de turno

- `KYNYKOS_AI_Agent#43`: `dirty` desde el 20 de abril y sin un solo check corriendo. El script lo puso tercero; no entra.
- `Wasm-Kalpixk_IA_DevOps`: **12 PRs Sentinel** abiertos, de 41 a 63 días sin revisar. Es el cúmulo más grande del portafolio.
- `cantabria-pms-demo#15` (astro 7.4.2 → 7.4.13): sigue `unstable` por el fallo de tipos en `astro check`. Su check `memoria` falla siempre por el regex del guardián que matchea `bot`.
- Portafolio: **2 alertas de Dependabot** abiertas de `astro`, ambas del 14 de noviembre (1 media del endpoint `/_image`, 1 baja de XSS en etiquetas dinámicas). Sin tocar.

## Nota de proceso

`scripts/cola.py` ya escribe en `docs/COLA.md` (arreglado el 19 de noviembre), así que el problema de la ruta duplicada está cerrado. Lo que sigue pendiente es el criterio de severidad y el `per_page=20` que esconde PRs en repos con más de 20 abiertos.

Sin PRs abiertos ni merges. Solo lectura y este registro.
