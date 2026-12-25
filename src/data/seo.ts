import { DETALLES } from '@/data/detalles';

// Identidad pública ya declarada en /yo/ y enlazada desde la portada.
export const SITE = 'https://julianjuarezmx01.github.io';
export const AUTHOR_URL = SITE + '/yo/';
export const AUTHOR_ID = AUTHOR_URL + '#persona';
export const WEBSITE_ID = SITE + '/#website';

export const author = {
  '@type': 'Person',
  '@id': AUTHOR_ID,
  name: 'Julián Alexander Juárez Alvarado',
  alternateName: ['JAJA.DEV', 'Julián Juárez', 'Julián Juárez Alvarado', 'JULIANJUAREZMX01'],
  url: AUTHOR_URL,
  jobTitle: 'Jefe de Sistemas y Automatización',
  description: 'Arquitectura de software, sistemas, automatización e IA local en Cancún, México.',
  sameAs: [
    'https://github.com/JULIANJUAREZMX01',
    'https://github.com/sistemascancunjefe-ai',
    'https://www.linkedin.com/in/julianjuarezalvarado/',
  ],
};

export function canonicalPath(path: string) {
  return path === '/' ? '/' : path.replace(/\/+$/, '') + '/';
}

const sourceProjects = {
  '/proyectos/kynicos/': { slug: 'kynicos', repo: 'KynicOS', languages: ['Python', 'Rust'] },
  '/proyectos/mueve/': { slug: 'mueve', repo: 'MueveCancun', languages: ['Rust', 'TypeScript'] },
  '/proyectos/kalpixk/': { slug: 'kalpixk', repo: 'Wasm-Kalpixk_IA_DevOps', languages: ['Rust', 'Python'] },
};

export function pageGraph(path: string, title: string, description: string) {
  const url = SITE + canonicalPath(path);
  const isProfile = canonicalPath(path) === '/yo/';
  const source = sourceProjects[canonicalPath(path) as keyof typeof sourceProjects];
  const codeId = url + '#code';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      author,
      {
        '@type': 'WebSite', '@id': WEBSITE_ID, url: SITE + '/',
        name: 'JAJA.DEV', inLanguage: 'es', publisher: { '@id': AUTHOR_ID },
      },
      {
        '@type': isProfile ? 'ProfilePage' : 'WebPage',
        '@id': url + '#webpage', url, name: title, description, inLanguage: 'es',
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': AUTHOR_ID },
        ...(isProfile ? { mainEntity: { '@id': AUTHOR_ID } } :
          source ? { mainEntity: { '@id': codeId } } : {}),
      },
      ...(source ? [{
        '@type': 'SoftwareSourceCode', '@id': codeId,
        url, name: DETALLES[source.slug].nombre, description: DETALLES[source.slug].resumen,
        codeRepository: 'https://github.com/JULIANJUAREZMX01/' + source.repo,
        programmingLanguage: source.languages,
        author: { '@id': AUTHOR_ID },
        mainEntityOfPage: { '@id': url + '#webpage' },
      }] : []),
    ],
  };
}
