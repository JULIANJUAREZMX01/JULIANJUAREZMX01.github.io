# ADR-027 — Archivo multimedia y cadena de procedencia creativa

- Estado: Propuesto (PR en borrador)
- Fecha: 2026-12-27
- Ámbito: JAJA.DEV / DIÓJAJAS / KYNOS 24K

## Contexto

El autor pidió organizar su producción musical y audiovisual de Gemini e integrarla en su portafolio estático. La Biblioteca de Gemini muestra 30 tarjetas multimedia sin título; sus fichas remiten a conversaciones y controles de descarga. El Canvas artístico tiene tres obras de demostración sintetizadas y almacenamiento local/Firestore, pero el portafolio público no tenía una ruta dedicada. El primer intento de exportar una pista desde el navegador agotó el tiempo de espera. No se afirma haber exportado esas 30 tarjetas.

## Decisión

1. Crear una página editorial `/multimedia/` con el layout Astro existente, navegación, sitemap y reproductores HTML nativos con `preload=none`. No añadir dependencia, telemetría de terceros ni servidor.
2. Los archivos públicos son copias autorizadas aportadas por el autor; conservar el binario exacto y registrar título, formato, duración y SHA-256. La autoría y los alias se distinguen como declaraciones del autor, no certificaciones independientes.
3. Mantener separadas las fuentes: Gemini (exportación e inventario detallado pendientes) y Biblioteca de ChatGPT (tres muestras materializadas para la primera integración). Nunca enlazar URLs de sesión, credenciales o documentos privados.
4. No sustituir obras por síntesis o demos. No mostrar reproductor si falta su archivo. Versiones, cortes y masters se clasifican por contenido y hash, no sólo por nombre. Los duplicados no se eliminan del repositorio original.
5. Los archivos grandes tendrán decisión posterior de alojamiento/CDN y publicación; no introducir coste recurrente ni LFS por sorpresa. Mantener el PR en borrador hasta verificar activos y build.

## Manifiesto inicial de integridad

| Obra / archivo de origen | Formato | Duración | SHA-256 de la copia materializada |
|---|---|---:|---|
| El rey del asfalto / el_rey_del_asfalto.mp3 | MP3 | 154.83 s | 61c09be10abc7b4b4af62301b378aac38313a5a9b5808a484c3b5e7aa9fd8a93 |
| Architects of the End / architects_of_the_end (1).mp3 | MP3 | 181.94 s | dacf9bc7727f027776e542dadc59e347c7f8feb8e62c8af7cf91c1b7f982521d |
| Vidrios polarizados / vidrios_polarizados.mp4 | MP4 | 86.87 s | 3a90b582621fe9d2ba79d4ba65c5af0f69b1dba1167f5d00ee2244dc0e1fadeb |

Las tres muestras proceden de archivos aportados a la Biblioteca ChatGPT; ninguna se describe como descarga de Gemini.

## Criterios de aceptación

- [ ] Confirmar nombres, tamaños y hashes en la rama del PR.
- [ ] Ejecutar `npm ci`, `npm run check`, `npm run build` y comprobar URL canónica en sitemap.
- [ ] Reproducir y descargar las tres muestras en navegador móvil/escritorio; comprobar el modo sin autoplay.
- [ ] Exportar y revisar cada pista o video Gemini con procedencia, privacidad y derechos antes de su incorporación; mantener el inventario privado y los originales intactos.
- [ ] Revisión humana y merge explícito; ausencia de un binario bloquea el despliegue.

## Consecuencias y reversión

El catálogo es indexable sin descargar audio/video automáticamente. El portafolio conserva su arquitectura estática. Las obras pendientes quedan señaladas honestamente, sin enlaces rotos. Revertir los commits del PR elimina la ruta, sus enlaces y copias públicas sin modificar las bibliotecas originales.
