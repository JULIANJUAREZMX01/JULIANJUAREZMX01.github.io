import type { APIRoute } from 'astro';
import { SITE } from '@/data/seo';
import { DETALLES } from '@/data/detalles';
import { REPOS } from '@/data/repos';

// Sólo páginas editoriales del portafolio. No listar utilidades QR,
// páginas de impresión, bóveda, archivos ni aplicaciones de otros repos.
export const GET: APIRoute = () => {
  const paths = [
    '/', '/yo/', '/cv/', '/servicios/', '/logros/', '/archivo/', '/multimedia/', '/nexus/',
    '/kynicos/', '/diogenes/', '/repos/', '/proyectos/tni-aurora/',
    ...Object.keys(DETALLES).map(slug => '/proyectos/' + encodeURIComponent(slug) + '/'),
    ...REPOS.filter(r => r.estado !== 'privado').map(r => '/repos/' + encodeURIComponent(r.slug) + '/'),
  ];
  const urls = [...new Set(paths)].sort().map(path => '<url><loc>' + SITE + path + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.join('\n') + '\n</urlset>\n',
  { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
