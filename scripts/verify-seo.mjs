// Verificación post-build sin dependencias ni acceso a servicios externos.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const site = 'https://julianjuarezmx01.github.io';
const read = name => readFileSync(join('dist', name), 'utf8');
const xml = read('sitemap.xml');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
assert.ok(urls.length >= 10);
assert.equal(new Set(urls).size, urls.length);
for (const path of ['/', '/yo/', '/proyectos/tni-aurora/']) assert.ok(urls.includes(site + path), path);
for (const path of ['/tarjeta/', '/escanea/', '/boveda.html']) assert.ok(!urls.includes(site + path), path);
assert.ok(read('robots.txt').includes('Sitemap: ' + site + '/sitemap.xml'));
for (const url of urls) {
  const parsed = new URL(url);
  assert.equal(parsed.origin, site);
  const html = read(join(parsed.pathname, 'index.html'));
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), url);
  const match = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/s);
  assert.ok(match, url);
  const graph = JSON.parse(match[1])['@graph'];
  const person = graph.find(node => node['@type'] === 'Person');
  const page = graph.find(node => node['@type'] === 'ProfilePage' || node['@type'] === 'WebPage');
  assert.equal(person['@id'], site + '/yo/#persona');
  assert.equal(page.url, url);
  assert.equal(page.author['@id'], person['@id']);
  assert.equal(page['@type'] === 'ProfilePage', parsed.pathname === '/yo/');
  if (parsed.pathname === '/yo/') assert.equal(page.mainEntity['@id'], person['@id']);
  assert.equal(person.sameAs.length, 3);
  assert.ok(person.sameAs.includes('https://github.com/sistemascancunjefe-ai'));
  assert.equal(person.name, 'Julián Alexander Juárez Alvarado');
  assert.ok(html.includes('href="' + site + '/llms.txt"'));
  const projects = { '/proyectos/kynicos/': 'KynicOS', '/proyectos/mueve/': 'MueveCancun', '/proyectos/kalpixk/': 'Wasm-Kalpixk_IA_DevOps' };
  const code = graph.find(node => node['@type'] === 'SoftwareSourceCode');
  if (projects[parsed.pathname]) {
    assert.equal(code['@id'], url + '#code');
    assert.equal(page.mainEntity['@id'], code['@id']);
    assert.equal(code.author['@id'], person['@id']);
    assert.equal(code.codeRepository, 'https://github.com/JULIANJUAREZMX01/' + projects[parsed.pathname]);
  } else assert.ok(!code);
  assert.ok(!('email' in person) && !('telephone' in person));
}
const llms = read('llms.txt');
for (const path of ['/yo/', '/proyectos/kynicos/', '/proyectos/mueve/', '/proyectos/kalpixk/']) {
  assert.ok(urls.includes(site + path));
  assert.ok(llms.includes(site + path));
}
assert.ok(!llms.includes('/sitemap-index.xml'));
console.log('SEO: ' + urls.length + ' URLs únicas con HTML, canonical y JSON-LD válidos; robots y exclusiones correctos.');
