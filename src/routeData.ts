import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import type { StarlightRouteData } from '@astrojs/starlight/route-data';
import { installations } from './navigation.mjs';

type Item = StarlightRouteData['sidebar'][number];
type Link = Extract<Item, { type: 'link' }>;
function allLinks(entries: Item[]): Link[] {
  return entries.flatMap(item => item.type === 'link' ? [item] : allLinks(item.entries));
}

export const onRequest = defineRouteMiddleware(({ locals }) => {
  const page = locals.starlightRoute;
  if (!page.hasSidebar) return;
  const section = page.sidebar.find(item =>
    item.type === 'group' && allLinks(item.entries).some(link => link.isCurrent));
  if (section?.type !== 'group') return;

  // Switching the top navigation changes both the sidebar and the reading sequence.
  page.sidebar = section.entries;
  if (page.entry.id.replace(/^en\//, '').startsWith('about')) {
    for (const item of page.sidebar) if (item.type === 'group') item.collapsed = false;
  }
  const links = allLinks(page.sidebar);
  const current = links.findIndex(link => link.isCurrent);
  const prefix = page.locale === 'en' ? '/en/' : '/';
  const bySlug = (slug: string) => links.find(link => link.href === prefix + slug + '/');
  const slug = page.entry.id.replace(/^en\//, '');
  const method = installations.includes(slug);
  page.pagination = {
    prev: method || slug === 'chat' ? bySlug('deploy') :
      slug === 'config' ? bySlug('start') : links[current - 1],
    next: method ? bySlug('chat') : links[current + 1],
  };
});
