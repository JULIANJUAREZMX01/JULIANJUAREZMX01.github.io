// Identidad pública ya declarada en /yo/ y enlazada desde la portada.
export const SITE = 'https://julianjuarezmx01.github.io';
export const AUTHOR_URL = SITE + '/yo/';
export const AUTHOR_ID = AUTHOR_URL + '#persona';
export const WEBSITE_ID = SITE + '/#website';

export const author = {
  '@type': 'Person',
  '@id': AUTHOR_ID,
  name: 'Julián Juárez Alvarado',
  alternateName: ['JAJA.DEV', 'Julián Juárez'],
  url: AUTHOR_URL,
  jobTitle: 'Jefe de Sistemas y Automatización',
  description: 'Sistemas, automatización y arquitectura DACC en Cancún, México.',
  sameAs: [
    'https://github.com/JULIANJUAREZMX01',
    'https://www.linkedin.com/in/julianjuarezalvarado/',
  ],
};

export function canonicalPath(path: string) {
  return path === '/' ? '/' : path.replace(/\/+$/, '') + '/';
}

export function pageGraph(path: string, title: string, description: string) {
  const url = SITE + canonicalPath(path);
  const isProfile = canonicalPath(path) === '/yo/';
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
        ...(isProfile ? { mainEntity: { '@id': AUTHOR_ID } } : {}),
      },
    ],
  };
}
