# ADR-030 — Nexus visual progresivo

Estado: Propuesto · 2026-12-27

## Contexto
El mapa existente permanece operativo. La propuesta visual necesita una ruta dedicada que no haga depender contenido y navegación de Canvas o WebAssembly.

## Decisión
- Crear /nexus/ sobre el layout común, sin librerías nuevas; conservar el mapa de portada y ofrecer enlace al laboratorio.
- Mostrar las fichas y fuentes en HTML; los botones mejoran la navegación si JavaScript está disponible.
- Limitar Canvas a decoración; acotar la densidad y pausarlo con pestaña oculta o movimiento reducido.
- Mantener el motor vectorial JavaScript puro hasta integrar y probar Rust/WASM en un PR separado.
- No equiparar declaraciones técnicas con benchmarks o producción comprobada.

## Validación y reversión
Comprobar check, build, canonical/sitemap, enlaces y comportamiento sin JavaScript. Probar teclado, foco, movimiento reducido y viewport móvil antes de merge. Revertir el PR retira la ruta y enlace sin alterar el grafo existente.
