# ADR-029 — Archivo público con evidencia acotada

Estado: Propuesto · 2026-12-27

## Contexto
La página histórica mezclaba declaraciones, conteos fechados y referencias no apropiadas para una ficha pública. El lector necesita distinguir fuente documental de capacidad probada.

## Decisión
- Publicar únicamente referencias públicas necesarias, con revisiones Git y fecha de corte.
- Etiquetar H (fuente observada), D (declaración) y NV (no verificado); no trasladar métricas históricas como mediciones actuales.
- Conservar identidad, enlaces canónicos y navegación sin nuevas dependencias.
- Tratar la revisión de historia y documentos restantes como una actividad separada: retirar un dato de una página no lo elimina de versiones previas.

## Validación y reversión
Comprobar build y HTML estático de /archivo/, enlaces públicos, ausencia de referencias privadas y legibilidad móvil. Las afirmaciones de rendimiento/producción siguen sin auditoría. Revertir el commit restaura la página previa; revisar privacidad antes de hacerlo.
