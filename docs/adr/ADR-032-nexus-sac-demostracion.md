# ADR-032 — Demostración SAC de stock ficticio

Estado: Propuesto · 2026-12-27

## Decisión
Agregar una simulación secuencial y aislada al laboratorio Nexus. El estado vive sólo en memoria local, empieza en seis piezas y no se conecta a servicios, pagos ni operaciones reales. El identificador de solicitud evita repetir el descuento, incluso tras rechazo o cancelación; un identificador con otro contenido se rechaza. Cancelar una reserva aceptada repone una sola vez.

La interfaz distingue entrada, validación, reserva y evidencia; muestra stock y bitácora accesibles. Sin JavaScript conserva la explicación con controles desactivados. El reinicio crea un escenario nuevo.

## Pruebas y alcance
- A solicita 4 piezas y B solicita 3: aceptar A, rechazar B, quedan 2.
- Orden inverso: aceptar B, rechazar A; 7 piezas siempre exceden el stock inicial.
- Replays, conflicto de ID, cantidad inválida, cancelación y reinicio.
- Esta prueba no demuestra exclusión mutua, transacciones distribuidas, durabilidad ni concurrencia; se necesitarían pruebas independientes contra un backend real.
- Revertir retira exclusivamente el demo; navegación y WASM continúan.
