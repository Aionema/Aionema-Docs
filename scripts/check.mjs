import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { flatten, guides, installations, paths, sections } from '../src/navigation.mjs';

const site = 'https://docs.aionema.chat';
const read = file => readFileSync(file, 'utf8');
const readPage = path => read('dist' + path + 'index.html');
const pages = readdirSync('dist', { recursive: true }).filter(file => /(^|\/)index\.html$/.test(file));
const fragmentMap = JSON.parse(read('src/legacy-fragments.json'));
const index = read('dist/llms.txt');
let links = 0;
let samples = 0;
let bookmarks = 0;
const jsonBlocks = file => Array.from(read(file).matchAll(/```json\r?\n([\s\S]*?)```/g), match => {
  samples++;
  return JSON.parse(match[1]);
});
const template = JSON.parse(read('dist/birth.json'));
assert.equal(template.name, '<Your Bot Name>');
assert.deepEqual(jsonBlocks('dist/deploy-prompt.md')[0], template);
assert.ok(readPage('/').includes('找到 [COUNT]'));
assert.ok(read('dist/llms-full.txt').includes('AIONEMA_LIFE_NAME'));
assert.equal(new Set(guides).size, guides.length, 'Duplicate menu entries');
assert.equal(pages.length, (guides.length + 1) * 2, 'Every page must have a matching translation and menu entry');

function checkTarget(path, value) {
  const url = new URL(value, site + path);
  if (url.origin !== site) return;
  const target = 'dist' + decodeURIComponent(url.pathname) + (url.pathname.endsWith('/') ? 'index.html' : '');
  assert.ok(existsSync(target), path + ' → ' + value);
  if (url.hash) {
    const id = decodeURIComponent(url.hash.slice(1));
    assert.ok(read(target).includes('id="' + id + '"'), path + ' → ' + value);
  }
  links++;
}

for (const [path, aliases] of Object.entries(fragmentMap)) {
  const html = readPage(path);
  for (const [hash, dest] of Object.entries(aliases)) {
    assert.ok(html.includes('oldLinks'), 'No bookmark handler at ' + path);
    assert.ok(dest.startsWith('/') && !dest.startsWith('//'));
    assert.ok(!html.includes('id="' + hash + '"'), 'Bookmark overrides a live heading at ' + path + hash);
    checkTarget(path, dest);
    bookmarks++;
  }
}

for (const slug of guides) {
  const zh = jsonBlocks('dist/md/' + slug + '.md');
  const en = jsonBlocks('dist/md/en/' + slug + '.md');
  assert.deepEqual(zh, en, 'JSON mismatched: ' + slug);
  if (slug === 'json/bot') assert.deepEqual(zh[0], template);
}

for (const file of pages) {
  const html = read('dist/' + file);
  const path = '/' + file.replace(/index\.html$/, '');
  const en = path.startsWith('/en/');
  const base = en ? '/en/' : '/';
  const slug = path.slice(base.length).replace(/\/$/, '');
  const peer = (en ? '/' : '/en/') + (slug ? slug + '/' : '');
  assert.doesNotMatch(html, /docs\/guides\/|\/Users\//);
  assert.ok(existsSync('dist' + peer + 'index.html'), 'Missing translation for ' + path);
  assert.ok(html.includes('lang="' + (en ? 'en' : 'zh-CN') + '"'), path);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, path);
  assert.ok(html.includes('rel="canonical" href="' + site + path + '"'), path);
  if (slug) {
    const markdown = '/md/' + (en ? 'en/' : '') + slug + '.md';
    assert.ok(html.includes('href="' + markdown + '"'), path);
    assert.ok(index.includes(site + markdown));
    assert.doesNotMatch(read('dist' + markdown), /<TabItem|<BirthFile|<Tabs|^import .+\.astro/m);
    const section = sections.find(s => flatten(s.items).includes(slug));
    assert.ok(section, 'No section for ' + path);
    const sidebar = html.match(/<sl-sidebar-state-persist\b[\s\S]+?<\/sl-sidebar-state-persist>/)?.[0];
    assert.ok(sidebar, path);
    const expected = flatten(section.items).map(id => base + id + '/');
    const actual = [...sidebar.matchAll(/<a href="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(actual, expected, 'Sidebar order: ' + path);
    assert.equal((sidebar.match(/aria-current="page"/g) || []).length, 1, path);
    assert.ok(sidebar.includes('href="' + path + '" aria-current="page"'), path);
    assert.ok(html.includes('href="' + expected[0] + '" aria-current="true"'), path);
    for (const [, href] of html.matchAll(/<a href="([^"]+)" rel="(?:prev|next)"/g)) {
      assert.ok(expected.includes(href), 'Pager leaves section at ' + path);
    }
    if (installations.includes(slug)) assert.ok(html.includes('href="' + base + 'chat/" rel="next"'), path);
  }
  for (const section of paths) assert.ok(html.includes('href="' + base + section.slug + '/"'), path);
  for (const [, value] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) checkTarget(path, value);
}
for (const base of ['/', '/en/']) {
  assert.match(readPage(base + 'ethos/'), /id="live-personality"/);
  assert.match(readPage(base + 'plugins/'), /id="native-catalog"/);
  const terms = readPage(base + 'about/eula/');
  assert.doesNotMatch(terms, /草案|\bdraft\b/i);
  assert.match(terms, /AGPL-3.0-only/);
  const legal = read('dist/md' + base + 'about/eula.md');
  assert.equal(legal.match(/^## /gm)?.length, 9);
  assert.match(legal, /1\.0/);
  assert.match(legal, /16 December 2026|2026 年 12 月 16 日/);
  assert.match(legal, /个人身份|personal capacities/);
  assert.match(legal, /第三方插件作者|third-party plugin authors/);
  const last = legal.slice(legal.lastIndexOf('## '));
  assert.match(last, /荷兰有管辖权的法院|competent courts of the Netherlands/);
  assert.match(last, /欧盟法律|European Union law/);
}
assert.ok(existsSync('dist/404.html') && existsSync('dist/pagefind/pagefind-entry.json'));
console.log('Verified', pages.length, 'pages,', bookmarks, 'old bookmarks,', links, 'local links and assets,', samples, 'JSON blocks.');
