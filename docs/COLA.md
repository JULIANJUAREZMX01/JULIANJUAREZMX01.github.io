# Cola multi-repositorio · 2026-12-15

Repos activos inventariados: **33** · unidades en cola: **79** (58 PRs, 21 issues) · tope diario: **3**

## Altas (48 h)

Tres unidades nuevas, todas de hoy y todas de rutina: los issues «Turno sentinel 2026-12-15» del portafolio (#9), KynicOS (#14) y sanaciones-cuanticas (#6). **Cero PRs nuevos** en las dos cuentas. El turno sigue siendo backlog.

## Elevación por seguridad (explícita)

El PR #68 de `KYNYKOS_AI_Agent` salió en la **posición 29 de 79**: `scripts/cola.py` pesa la edad y 34 días lo dejan al fondo.

Corrección de mi reporte de ayer: hoy **no** es un problema de paginación. El repo tiene 27 PRs abiertos, pero #68 es el segundo más nuevo, así que entra en el `per_page=20`. Ayer el mismo PR quedaba fuera porque el inventario se armó con otro orden. Lo que sí sigue roto es el criterio: sin peso de severidad, un HIGH parcheado nunca compite con un PR de 289 días.

Se eleva a mano al **puesto 1**. Día 15.

## Turno de hoy (máximo 3)

### 1. PR #68 · JULIANJUAREZMX01/KYNYKOS_AI_Agent · 🔒 HIGH · CORREGIR (delta chico) y aprobar
https://github.com/JULIANJUAREZMX01/KYNYKOS_AI_Agent/pull/68

`Sentinel: Fix argument injection in git_operation`. 4 archivos, +111/−8, `mergeable_state: clean`, un solo check (`memoria`) en verde y sin suite real. Un commit, sin cambios desde el 11 de noviembre.

Estado verificado del diff: lista blanca del primer token con `shlex.split`, validación de `repo_path` con `_is_safe_path()`, y bloqueo de `-c`, `--config-env`, `--upload-pack`, `--receive-pack`, `--exec-path` (incluida la forma `--flag=valor`).

**Falta:** tres banderas fuera de la lista negra: `--git-dir`, `--work-tree` y `--output`. La última permite escritura arbitraria de archivo con `git diff --output=/ruta`. Son tres líneas y un test.

**Decisión:** corregir ese delta y mergear. El mismo defecto vive en #49, #60, #62 y #66: consolidar en #68 y cerrar los otros cuatro. El merge requiere autorización de Julián.

### 2. PR #1 · sistemascancunjefe-ai/asio-platform · POSPONER
https://github.com/sistemascancunjefe-ai/asio-platform/pull/1

`Netlify Deploy Error: Missing packageManager Field in package.json`. El arreglo declarado es un campo. El diff real: **+5,636/−14 en 9 archivos**, con artefactos de `.netlify/` y sitemap regenerado. Sin tocar desde el 1 de marzo; el repo no recibe push desde esa fecha.

**Decisión:** posponer, decimoquinta vez por lo mismo. Que rehaga el diff mínimo y meta `.netlify/` al `.gitignore`.

### 3. PR #127 · sistemascancunjefe-ai/MueveRepartoEnCancun- · CORREGIR
https://github.com/sistemascancunjefe-ai/MueveRepartoEnCancun-/pull/127

`Add comprehensive tests for session management`. 1 archivo, +177, sin tocar desde el 4 de abril. GitHub lo da `dirty`: conflicto contra `main`. El repo no recibe push desde el 25 de mayo.

**Decisión:** rebase y reejecutar la suite. Riesgo bajo, valor claro.

## Fuera de turno

- `KYNYKOS_AI_Agent#43`: `dirty` desde el 20 de abril y sin un solo check corriendo. El script lo puso tercero; no entra.
- `Wasm-Kalpixk_IA_DevOps`: **12 PRs Sentinel** abiertos, de 42 a 64 días sin revisar. Es el cúmulo más grande del portafolio.
- `cantabria-pms-demo#15` (astro 7.4.2 → 7.4.13): sigue `unstable` por el fallo de tipos en `astro check`. Su check `memoria` falla siempre por el regex del guardián que matchea `bot`.

## Alertas de dependencias (portafolio)

Cuatro alertas abiertas, y dos son de hoy:

- **`css-what` 7.0.0, media** · GHSA-4x64-245j-54h4 · acepta y reemite delimitadores estructurales de CSS en selectores (escape de ámbito en consumidores).
- **`css-what` 7.0.0, media** · GHSA-9j36-46c5-8qff · serializar AST de selectores muy anidados agota la pila.
- `astro`, media (14 nov) · `astro`, baja (14 nov).

Parche disponible para las dos nuevas: `css-what` **8.1.0**. Es dependencia transitiva (cadena de `cheerio`/`css-select`), así que el bump puede requerir `overrides` en `package.json`. Sin tocar.

## Nota de proceso

`scripts/cola.py` ya escribe en `docs/COLA.md`. Sigue pendiente el criterio de severidad, que es la causa real de esta elevación diaria, y revisar el `per_page=20` en repos con más de 20 abiertos.

Sin PRs abiertos ni merges. Solo lectura y este registro.
