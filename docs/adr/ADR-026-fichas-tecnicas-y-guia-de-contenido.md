# ADR-026 · Extender identidad y fichas técnicas sin duplicar rutas

**Fecha:** 2026-12-25 · **Estado:** Propuesto para revisión del propietario.

## Contexto
El PR #12 publicó canonical, grafo de identidad, robots y sitemap.xml (ADR-025). El kit posterior proponía reemplazar la capa SEO, crear páginas estáticas paralelas y adoptar sitemap-index.xml, lo que duplicaría rutas o rompería referencias existentes. Las fichas previas mezclaban capacidades documentadas y disponibilidad no comprobada.

## Decisión
- Mantener Base.astro, Person /yo/#persona, WebSite y el sitemap.xml editorial existente. No sumar dependencias ni modificar robots o políticas de entrenamiento.
- Incorporar el nombre completo suministrado por el titular y ya visible en los créditos del README de MueveCancun, enlazando ambas cuentas GitHub en perfil y sameAs.
- Ampliar las tres fichas existentes desde DETALLES y añadir SoftwareSourceCode enlazado al autor canónico, sin crear rutas competidoras. La ruta editorial de MueveCancún permanece /proyectos/mueve/.
- Añadir llms.txt como guía pública opcional, no como mecanismo de indexación garantizada. Enlaces y descripción coherentes con la interfaz.
- Documentar sólo atributos observados en repositorios: [KynicOS README](https://github.com/JULIANJUAREZMX01/KynicOS), [MueveCancun README](https://github.com/JULIANJUAREZMX01/MueveCancun), [Kalpixk contrato WIT](https://github.com/JULIANJUAREZMX01/Wasm-Kalpixk_IA_DevOps/blob/main/kalpixk.wit).

## Consecuencias y verificación
Sin cambios a CI, rutas o políticas públicas. Reversible con git revert. El test post-build comprueba canonical, identidad, relación SoftwareSourceCode y enlaces de llms.txt a rutas generadas. Search Console debe recibir sitemap.xml; no se afirma indexación en buscadores ni citas de IA. Separamos código/documentación verificable de disponibilidad y resultados de rendimiento no reensayados.
