# Aionema 恒宇 · ChatBot 使用手册

[简体中文](https://docs.aionema.chat/) · [English](https://docs.aionema.chat/en/) · [给 AI 助手的部署提示词](public/deploy-prompt.md) · [新建机器人模板](public/birth.json)

[使用手册](src/content/docs/start.md) · [配置参考](src/content/docs/json.md) · [常见问题](src/content/docs/faq.md) · [关于恒宇](src/content/docs/about.md) · [开源许可](src/content/docs/about/license.md) · [EULA v1.0](src/content/docs/about/eula.md)

This bilingual Astro Starlight site covers setup, everyday use and troubleshooting. Start with the [English quick start](src/content/docs/en/start.md) or look up [the JSON behind the console](src/content/docs/en/json.md).

## 本地预览 · Local preview

Use Node.js 24 and npm. Run from the repository root.

```sh
npm ci
npm test
npm run preview
```

`npm run dev` starts the editor preview. Use the production preview to test search. `npm test` checks types, builds the static site and verifies local links, headings, language pairs, example JSON and setup navigation.

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Repository | `Aionema/Aionema-Docs` |
| Production branch | `main` |
| Root | Repository root |
| Node.js | `24.17.0`, pinned in `.node-version` |
| Build command | `npm run build` |
| Output | `dist` |
| Custom domain | `docs.aionema.chat` |

The site serves static files. Add the custom domain in the Pages project. [Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)

## 更新手册 · Editing

- Keep Chinese guides in [src/content/docs](src/content/docs/) and English guides in [en](src/content/docs/en/) with matching slugs. The [navigation tree](src/navigation.mjs) controls the localized sidebar, section order and Markdown index. Each installation method leads to sign-in.
- Give each topic a short, descriptive title. Keep examples in the body. Map any moved heading in [legacy bookmarks](src/legacy-fragments.json).
- Check labels and commands against the matching release. Identify features available only in the source build. Use placeholders for user-owned values and keep the mascot out of configuration defaults.
- The [name form](src/components/BirthFile.astro) creates `birth.json` in the reader’s browser. Keep its template aligned with the [bot initialization reference](src/content/docs/json/bot.md) and [deployment prompt](public/deploy-prompt.md).
- The build assembles `/llms.txt`, `/llms-full.txt` and `/md/` from the guides. Edit the sources, then rebuild to refresh these generated files.
- The star emblem and dawn illustration come from the Aionema website. The handbook uses [Astro Starlight](https://starlight.astro.build/) and the repository’s [AGPL-3.0-only license](LICENSE).
