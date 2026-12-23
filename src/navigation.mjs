// Use the same reading order for both languages, the sidebar and the Markdown index.
const group = (label, en, items) => ({ label, translations: { en }, items, collapsed: true });

export const sections = [
  group('手册', 'Handbook', [
    group('开始', 'Getting started', [
      'start', 'deploy', 'deploy/windows', 'deploy/macos', 'deploy/linux', 'docker', 'agent',
    ]),
    group('配置', 'Configuration', [
      'config', 'config/bot', 'models', 'models/parameters', 'models/search', 'config/memory',
    ]),
    group('接入平台', 'Messaging platforms', [
      'platforms', 'platforms/qq', 'platforms/telegram',
    ]),
    group('功能', 'Features', [
      'pacing', 'initiative', 'memory', 'memory/images', 'ethos',
    ]),
    group('插件', 'Plugins', ['plugins', 'plugins/manage']),
    group('WebUI', 'Web UI', [
      'chat', 'webui/chats', 'webui/access', 'webui/history', 'webui/settings',
      group('数据管理', 'Data management', ['webui/memory', 'backup', 'backup/maibot']),
    ]),
  ]),
  group('配置参考', 'Reference', [
    group('基础配置', 'Basics', ['json', 'json/bot', 'json/console']),
    group('模型与记忆', 'Models and memory', [
      'json/models', 'json/parameters', 'json/memory', 'json/visual',
    ]),
    group('连接与会话', 'Connections and chats', ['json/platforms', 'json/chats']),
    group('插件', 'Plugins', ['json/plugins']),
  ]),
  group('常见问题', 'FAQ', [
    group('问题分类', 'Topics', ['faq', 'faq/setup', 'faq/chat', 'faq/models', 'faq/data']),
  ]),
  group('关于', 'About', [
    group('项目', 'Project', ['about', 'about/releases', 'about/contributing']),
    group('许可与条款', 'License and terms', ['about/license', 'about/eula']),
  ]),
];

export const flatten = items => items.flatMap(item => typeof item === 'string' ? [item] : flatten(item.items));
export const guides = flatten(sections);
export const paths = sections.map(section => ({
  label: section.label, en: section.translations.en, slug: flatten(section.items)[0],
}));

// The installation methods are alternatives. Each ends at the same login screen.
export const installations = ['deploy/windows', 'deploy/macos', 'deploy/linux', 'docker', 'agent'];
