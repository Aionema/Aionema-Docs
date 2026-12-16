// Build plain-text companions from the same material readers see on the site.
import { sections, flatten } from '../src/navigation.mjs';
import { dirname } from 'node:path';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';

const origin = 'https://docs.aionema.chat';
const index = [
  '# Aionema · 恒宇 ChatBot',
  '',
  '> Follow the instructions for the installed version. Confirm the name and persistent storage with the owner before initialization.',
  '',
  '- [Deployment instructions](' + origin + '/deploy-prompt.md)',
  '- [New bot template](' + origin + '/birth.json)',
  '- [Complete handbook](' + origin + '/llms-full.txt)',
];
const full = [readFileSync('public/deploy-prompt.md', 'utf8')];
for (const lang of ['', 'en/']) {
  const dir = 'src/content/docs/' + lang;
  mkdirSync('public/md/' + lang, { recursive: true });
  index.push('', lang ? '## English' : '## 简体中文', '');
  for (const section of sections) {
    index.push('### ' + (lang ? section.translations.en : section.label), '');
    for (const route of flatten(section.items)) {
      const file = route + (existsSync(dir + route + '.mdx') ? '.mdx' : '.md');
      const slug = lang + route;
      mkdirSync(dirname('public/md/' + slug + '.md'), { recursive: true });
      const raw = readFileSync(dir + file, 'utf8').replaceAll('\r\n', '\n');
      const [, meta, content] = raw.split(/^---$/m);
      const title = meta.match(/^title: (.+)$/m)[1];
      const description = meta.match(/^description: (.+)$/m)[1];
      const body = content
        .replace(/^import .+$/gm, '')
        .replace(/^<TabItem label="([^"]+)">$/gm, '### $1')
        .replace(/^<\/?Tab(?:s|Item).*?>$|^<BirthFile \/>$|^<a id="[^"]+"><\/a>$/gm, '')
        .replace(/\]\(\/(?!\/)/g, '](' + origin + '/')
        .replace(/\]\(#/g, '](' + origin + '/' + slug + '/#')
        .replace(/\n{3,}/g, '\n\n').trim();
      const text = '# ' + title + '\n\n' + origin + '/' + slug + '/\n\n' + body + '\n';
      writeFileSync('public/md/' + slug + '.md', text);
      full.push(text);
      index.push('- [' + title + '](' + origin + '/md/' + slug + '.md) — ' + description);
    }
    index.push('');
  }
}
writeFileSync('public/llms.txt', index.join('\n') + '\n');
writeFileSync('public/llms-full.txt', full.join('\n\n'));
