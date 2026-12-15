// Build plain-text companions from the same material readers see on the site.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';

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
const order = ['start','deploy','docker','agent','chat','models','platforms','pacing','memory','ethos','plugins','backup','faq','json'];
for (const lang of ['', 'en/']) {
  const dir = 'src/content/docs/' + lang;
  mkdirSync('public/md/' + lang, { recursive: true });
  index.push('', lang ? '## English' : '## 简体中文', '');
  const files = readdirSync(dir).filter(name => /\.mdx?$/.test(name) && !name.startsWith('index.'));
  for (const file of files.sort((a,b) => order.indexOf(a.split('.')[0]) - order.indexOf(b.split('.')[0]))) {
    const slug = lang + file.split('.')[0];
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
}
writeFileSync('public/llms.txt', index.join('\n') + '\n');
writeFileSync('public/llms-full.txt', full.join('\n\n'));
