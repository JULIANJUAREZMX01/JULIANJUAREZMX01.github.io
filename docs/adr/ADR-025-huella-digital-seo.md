# ADR-025 · Identidad semántica y descubrimiento del portafolio

**Fecha:** 2026-12-24 · **Estado:** Propuesto para revisión por el propietario.

## Contexto
La auditoría del 24/12 encontró portada, /yo/ y TNI–Aurora con HTTP 200 y texto rastreable, pero sin canonical ni JSON-LD en esas tres páginas. /robots.txt, /sitemap.xml y /sitemap-index.xml devolvieron 404. Las consultas de identidad no devolvieron resultados en una comprobación; no equivalen a un informe de indexación de Google.

## Decisión
- Identidad profesional ya pública en /yo/ como entidad Person con identificador estable. ProfilePage declara esa entidad; los perfiles GitHub y LinkedIn existentes se enlazan con sameAs y enlaces visibles.
- WebSite y WebPage identifican el sitio y su autoría; canonical y Open Graph utilizan la URL propia de cada página, sin parámetros.
- Sitemap estático generado desde la lista editorial y los inventarios de proyectos/repos del código. Excluir rutas auxiliares, bóveda y repos privados. No inventar lastmod.
- Robots declara el sitemap y conserva la accesibilidad pública existente. La elegibilidad de búsqueda y las políticas de entrenamiento de IA son distintas; no se modifica esa última política.
- No incorporar servicios de pago, librerías ni contenido masivo; no prometer indexación, ranking, grafo de conocimiento ni citas de IA.

## Consecuencias y pruebas
El sitio sigue siendo estático y reversible. Verificar que cada URL del sitemap corresponda a un HTML generado, tenga canonical propio y datos de identidad coherentes. La prueba local no demuestra que un buscador haya indexado la página. Validar después del despliegue, registrar propiedad de Search Console, enviar sitemap y revisar cobertura, impresiones y referencias; evaluar Bing/IA por separado. La exclusión del sitemap no es un control de acceso ni desindexa contenido; las rutas privadas requieren autenticación real.

## Referencias
- [Google: optimización para búsqueda generativa](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google: ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [OpenAI: rastreadores](https://developers.openai.com/api/docs/bots)
