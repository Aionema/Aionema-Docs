import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import { sections } from './src/navigation.mjs';

export default defineConfig({
  site: 'https://docs.aionema.chat',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: { 'zh-CN': '恒宇使用手册', en: 'Aionema Handbook' },
      logo: { src: './src/assets/mark.svg' },
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: { label: '简体中文', lang: 'zh-CN' },
        en: { label: 'English', lang: 'en' },
      },
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Aionema/Aionema' }],
      routeMiddleware: './src/routeData.ts',
      components: {
        Sidebar: './src/components/GuideSidebar.astro',
        SocialIcons: './src/components/Shortcuts.astro',
        PageTitle: './src/components/GuideTitle.astro',
      },
      expressiveCode: { defaultProps: { wrap: true } },
      customCss: ['./src/styles/manual.css'],
      sidebar: sections,
    }),
  ],
});
