import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const site = 'https://docs.aionema.chat';
const read = file => readFileSync(file, 'utf8');
const pages = readdirSync('dist', { recursive: true }).filter(file => /(^|\/)index\.html$/.test(file));
let links = 0;
let samples = 0;
const jsonBlocks = file => Array.from(read(file).matchAll(/```json\r?\n([\s\S]*?)```/g), match => {
  samples++;
  return JSON.parse(match[1]);
});
const template = JSON.parse(read('dist/birth.json'));
assert.equal(template.name, '<Your Bot Name>');
assert.deepEqual(jsonBlocks('dist/deploy-prompt.md')[0], template);
const examples = jsonBlocks('dist/md/json.md');
assert.deepEqual(examples, jsonBlocks('dist/md/en/json.md'));
assert.deepEqual(examples[0], template);
assert.ok(read('dist/index.html').includes('找到 [COUNT]'));
assert.ok(read('dist/llms-full.txt').includes('AIONEMA_LIFE_NAME'));
for (const file of pages) {
  const html = read('dist/' + file);
  assert.doesNotMatch(html, /docs\/guides\/|\/Users\//);
  const path = '/' + file.replace(/index\.html$/, '');
  const en = path.startsWith('/en/');
  const peer = en ? path.slice(3) : '/en' + path;
  assert.ok(existsSync('dist' + peer + 'index.html'), 'Missing translation for ' + path);
  assert.ok(html.includes('lang="' + (en ? 'en' : 'zh-CN') + '"'), path);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, path);
  assert.ok(html.includes('rel="canonical" href="' + site + path + '"'), path);
  if (!['/', '/en/'].includes(path)) {
    const markdown = '/md' + path.slice(0, -1) + '.md';
    assert.ok(html.includes('href="' + markdown + '"'), path);
    assert.ok(read('dist/llms.txt').includes(site + markdown));
    assert.doesNotMatch(read('dist' + markdown), /<TabItem|<BirthFile|<Tabs|^import .+\.astro/m);
  }
  for (const [, value] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = new URL(value, site + path);
    if (url.origin !== site) continue;
    const target = 'dist' + decodeURIComponent(url.pathname) + (url.pathname.endsWith('/') ? 'index.html' : '');
    assert.ok(existsSync(target), path + ' → ' + value);
    if (url.hash) {
      const id = decodeURIComponent(url.hash.slice(1));
      assert.ok(read(target).includes('id="' + id + '"'), path + ' → ' + value);
    }
    links++;
  }
}
for (const prefix of ['', 'en/']) {
  jsonBlocks('dist/md/' + prefix + 'platforms.md');
  assert.match(read('dist/' + prefix + 'ethos/index.html'), /id="live-personality"/);
  for (const slug of ['deploy', 'docker', 'agent']) {
    assert.ok(read('dist/' + prefix + slug + '/index.html').includes('href="/' + prefix + 'chat/" rel="next"'));
  }
}
assert.ok(existsSync('dist/404.html') && existsSync('dist/pagefind/pagefind-entry.json'));
console.log('Verified', pages.length, 'pages,', links, 'local links and assets,', samples, 'JSON blocks.');
