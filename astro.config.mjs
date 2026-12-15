import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const group = (label, en, items) => ({ label, translations: { en }, items, collapsed: true });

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
      components: {
        SocialIcons: './src/components/Shortcuts.astro',
        PageTitle: './src/components/GuideTitle.astro',
      },
      expressiveCode: { defaultProps: { wrap: true } },
      customCss: ['./src/styles/manual.css'],
      sidebar: [
        group('开始使用', 'Get started', ['start', 'deploy', 'docker', 'agent']),
        group('WebUI 管理台', 'Web UI', ['chat', 'models', 'platforms', 'pacing']),
        group('日常使用', 'Everyday use', ['memory', 'ethos', 'plugins', 'backup']),
        group('查找答案', 'Reference', ['faq', 'json']),
      ],
    }),
  ],
});
