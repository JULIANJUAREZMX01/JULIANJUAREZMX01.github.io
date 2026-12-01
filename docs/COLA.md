# Cola multi-repositorio · 2026-12-01

Repos activos inventariados: **33** · unidades en cola: **71** · tope diario: **3**

## Turno de hoy (máximo 3)

1. **[PR #68] JULIANJUAREZMX01/KYNYKOS_AI_Agent** — SEGURIDAD (HIGH): Fix argument injection in `git_operation`
   https://github.com/JULIANJUAREZMX01/KYNYKOS_AI_Agent/pull/68
   Estado: open, `clean`, +111/−8, 4 archivos. Único CI: `memoria` en verde.
   Decisión: **corregir**. Cuatro PRs abiertos del mismo defecto (#49, #60, #62, #66). Consolidar en #68, cerrar los otros tres y añadir casos de bypass antes del merge.

2. **[PR #15] JULIANJUAREZMX01/cantabria-pms-demo** — REMEDIACIÓN: bump astro 7.4.2 → 7.4.13
   https://github.com/JULIANJUAREZMX01/cantabria-pms-demo/pull/15
   Estado: `verify` FALLA (astro check / TypeScript estricto); `memoria` falla por falso positivo del guardián (regex incluye `bot`, todo PR de Dependabot falla siempre).
   Decisión: **corregir**. No mergear hasta arreglar tipos y el guardián.

3. **[PR #127] sistemascancunjefe-ai/MueveRepartoEnCancun-** — pruebas para `session.ts`
   https://github.com/sistemascancunjefe-ai/MueveRepartoEnCancun-/pull/127
   Estado: `dirty` (conflicto contra `main`), +177, 1 archivo, 241 días.
   Decisión: **corregir**. Rebase y reejecutar la suite.

## Alerta de seguridad (fuera del ranking)

- Portafolio `JULIANJUAREZMX01.github.io`: **18 alertas Dependabot**, 1 crítica, 6 altas, 7 medias, 4 bajas (astro 13, sharp 3, zod 1, esbuild 1). Sin tocar desde meses.
- El script no tiene criterio de severidad: ordena por edad. El PR #68 (HIGH, 20 días) quedó en posición 29 de 71 y se elevó a mano.

## Fuera de turno

- `KYNYKOS_AI_Agent#43` — `dirty` desde abril, no mergeable.
- `asio-platform#1` — pospuesto por sexta vez: diff de +5,636/−14 para un arreglo de dos líneas.
- `MueveRepartoEnCancun-#129` — `clean` pero su objetivo (build Render) no es verificable: Render sigue suspendido por billing.
