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
  assert.equal(person.sameAs.length, 2);
  assert.ok(!('email' in person) && !('telephone' in person));
}
console.log('SEO: ' + urls.length + ' URLs únicas con HTML, canonical y JSON-LD válidos; robots y exclusiones correctos.');
