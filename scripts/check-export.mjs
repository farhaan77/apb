import { readFile, access, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';
const html=await readFile('out/index.html','utf8');
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size,'IDs must be unique');
for(const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(match[1]),`Missing section target ${match[1]}`);
for(const match of html.matchAll(/(?:src|href)="(\/[^"?#]*)"/g)) {
  if(match[1]==='/')continue;
  await access(`out${match[1]}`);
}
for(const match of html.matchAll(/srcSet="([^"]+)"/gi)) {
  for(const image of match[1].split(',').map(s=>s.trim().split(' ')[0])) if(image.startsWith('/')) await access(`out${image}`);
}
for(const id of ['teams','fixtures','standings','about','players','news','media','register','partners']) assert.ok(ids.includes(id));
assert.match(html, /name="robots" content="noindex, nofollow"/);
assert.match(html, /fetchPriority="high"/i);
assert.match(html, /<main/);
assert.match(html, /<table/);
assert.match(html, /<caption/);
assert.match(html, /<dialog/);
assert.ok(!html.includes('schema.org/SportsEvent'),'No fictional sports event structured data');
await access('out/images/social-share.jpg');
for(const route of ['admin','referee','tournament']){
  const portal=await readFile(`out/${route}/index.html`,'utf8');
  assert.match(portal,/<main/,'Each portal must have a main landmark');
  assert.match(portal,/<h1/,'Each portal must have an initial heading');
  assert.match(portal,/name="robots" content="noindex, nofollow"/);
  assert.match(portal,/<noscript>/,'Interactive portals explain the JavaScript requirement');
  const portalIds=[...portal.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(portalIds.length,new Set(portalIds).size,`${route} IDs must be unique`);
}
await access('out/videos/apb-hero-rally.mp4');
assert.ok((await stat('out/videos/apb-hero-rally.mp4')).size<5_000_000,'Hero video must remain under the 5 MB delivery budget');
console.log('PASS: unique IDs, every fragment link, local asset URLs, responsive image variants, required sections, noindex, hero priority, semantic landmarks and social image.');
