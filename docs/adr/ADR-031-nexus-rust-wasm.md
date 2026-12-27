# ADR-031 — Motor vectorial Rust/WASM local

Estado: Propuesto · 2026-12-27

## Decisión
El Canvas reutiliza un kernel numérico sin E/S compilado desde Rust 1.101.0 para wasm32-unknown-unknown. El ABI exporta dos funciones f64. El binario de 457 bytes se incluye como base64 para evitar peticiones de red y se valida por SHA-256. El script build-nexus-wasm.mjs comprueba reproducción byte a byte con el toolchain fijado; npm y el build Astro no requieren Rust.

Al iniciar, el cliente mantiene JavaScript disponible y adopta WASM sólo si la instancia expone el ABI y pasa sentinelas numéricos. Un error al instanciar activa el fallback explícito. El render sigue decorativo y no afecta la navegación.

## Criterios
- check, build, prueba de hash de binario y 2,000 vectores de equivalencia en Node 24.
- Fallos de compilación o ABI deben conservar JavaScript.
- Compilación reproducible desde la fuente; no sustituir por binario generado de otra forma.
- Verificación visual real y cambio de estado del motor pendientes de revisión humana.
- Revertir este PR deja el motor JS del laboratorio intacto.
