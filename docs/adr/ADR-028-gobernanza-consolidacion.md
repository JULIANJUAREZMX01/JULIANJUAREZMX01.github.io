# ADR-028 · Consolidación del ecosistema y foco de ejecución

**Fecha:** 2026-12-27 · **Estado:** Propuesto para revisión del propietario.

**Ámbito:** portafolio JAJA.DEV y coordinación multirepositorio, sin mutaciones operativas.

## Contexto

La dispersión de iniciativas y dependencias diluye la ejecución. La cola multirepo registra la prioridad operativa; este ADR propone distinguir construcción activa de conservación. Complementa las decisiones vigentes de identidad y evidencias (ADR-025/026), la arquitectura y [la cola](../COLA.md), sin sustituirlas.

## Decisión

Mantener como máximo dos frentes de construcción activos. Cada unidad tiene responsable, criterio de aceptación y evidencia reproducible. Se conserva el límite de tres unidades del turno diario de COLA y las excepciones por seguridad.

Identidad canónica JAJA.DEV: ingeniería OT/IT, sistemas local-first, automatización e IA, con Rust y WebAssembly donde aporten valor medible. El portafolio conecta problema, decisión, implementación y pruebas. No atribuir capacidades, métricas ni producción no verificadas; no cambia perfiles externos.

| Clase | Frente | Primer criterio de aceptación |
|---|---|---|
| Construcción 1 | TNI y marcas hermanas (Aurora, Aborol, Cruzito City) | Por marca autorizada: catálogo aprobado, costos/precios y pesos netos confirmados, pedido y confirmación probados; distinguir prototipo de servicio activo. |
| Construcción 2 | KynicOS | Una rutina operativa reproducible con entrada y salida, pruebas, rollback y permisos mínimos; local-first por defecto. |
| Conservación | MueveCancún y Kalpixk | Corregir regresiones y seguridad; comprobar CI y estado del servicio, sin nuevas funcionalidades no urgentes. |
| Incubación | Otros proyectos / laboratorios | Sandbox máximo 4 horas por semana; hipótesis y evidencia documentadas; ninguna promesa o publicación automática. |

## Triage del turno

1. P0: incidente crítico, credenciales o datos expuestos, seguridad inmediata. Desplaza temporalmente los frentes y notifica; las acciones irreversibles requieren autorización. P1: desbloquea aceptación de frente activo o regresión relevante, ordenada por negocio y riesgo. P2: mantenimiento programado. P3: sandbox o espera. Registrar evidencia actual en COLA, no ordenar sólo por antigüedad.
2. DACC: Decidir (objetivo, riesgo y alcance); Archivar (ADR, issue/PR y fuentes); Construir (rama pequeña, pruebas, cambios acotados); Cerrar (revisión del diff/CI, autorización de merge y evidencia de despliegue si aplica). No suprimir controles de calidad.
3. Delegar a KynicOS, Gemini, Jules o Codex únicamente tareas delimitadas, con permisos mínimos y sin exponer credenciales ni datos privados. Verificar disponibilidad antes de asignar. La rama y la evidencia son el resultado; el propietario autoriza merge y operaciones.
4. Congelar nuevas funcionalidades no prioritarias no equivale a archivar, borrar, transferir, privatizar, renombrar ni modificar perfiles/dominios. Cualquier cambio de acceso, visibilidad o publicación requiere una decisión independiente.

## Revisión a 14 días

Contar desde la aprobación efectiva; si ocurre hoy, revisar el 2027-01-10. Revisar entregables aceptados (no sólo commits), horas de sandbox por semana, incidentes/riesgos atendidos, bloqueos y progreso contra el criterio de cada frente. Decidir continuar, reformular, sustituir un frente o posponerlo. No presentar los objetivos como resultados alcanzados.

## Consecuencias y reversibilidad

Menos trabajo en paralelo; se aplazan funciones no urgentes. Se preservan historial, mantenimiento y seguridad. La reversión consiste en modificar o retirar esta política mediante una decisión registrada. Este PR no modifica CI, catálogo, publicación, permisos ni aplicaciones. La verificación consiste en revisión documental, registro de memoria y controles CI existentes.
