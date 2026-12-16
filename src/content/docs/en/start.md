---
title: Quick start
description: Choose an installation method, test a local conversation and connect a model and platform.
---

Start with installation and sign-in. These two steps are enough to test local chat and memory without an API key. Add a model and messaging platform when you are ready.

## Installation methods

[Windows](/en/deploy/windows/) · [macOS](/en/deploy/macos/) · [Linux](/en/deploy/linux/) · [Docker](/en/docker/) · [AI-assisted installation](/en/agent/)

Choose a permanent data folder for a native installation or a bind mount or named volume for Docker. Store it separately from the program. For existing installations see [sign-in](/en/chat/) or [backup and recovery](/en/backup/).

## Versions and naming

The download instructions use the [alpha.24 package](https://github.com/Aionema/Aionema/releases/tag/v0.1.0-alpha.24). Use the installation page to generate `birth.json` with your bot and chat names before the first start.

**Beta RC** means the local candidate `0.1.0-beta.0.rc.1`. If you have this build, [create a bot](/en/config/bot/) or [import from MaiBot](/en/backup/maibot/) at first sign-in. Give each version separate storage. Aster is the project mascot. Choose your own bot name and replace labels such as `<Your Bot Name>` including the brackets.

## Local chat test

1. Start the program as shown in the installation guide. Copy the first administrator token from the terminal and sign in to the [local console](http://127.0.0.1:8787/).
2. Check the bot’s name and select your local chat. For a reproducible test in local mode, send these two lines as separate messages. They teach the bot a phrase in Chinese and ask what it means.

```text
我们群里“追星”就是一起去山顶看星图
追星是什么意思？
```

3. Look for `一起去山顶看星图` (going up the hill together to look at the star chart). Select **View reply sources** to find the original message.

Stop the program and start the same version with the same folder. If the messages are still there, your storage works. If the chat looks empty, [check the folder and port](/en/faq/data/).

## Models and platforms

Open [Models](/en/models/). On alpha.24, select **Use this service**. On Beta RC, test and apply the Planner under **Tasks**. Ask a new question in the console, then [connect QQ or Telegram](/en/platforms/). Start with one private chat. A group can generate billable model requests even when nobody mentions the bot.

## Common tasks

[Model setup](/en/models/) · [QQ](/en/platforms/qq/) · [Telegram](/en/platforms/telegram/) · [Long-term memory](/en/memory/) · [Marketplace](/en/plugins/) · [FAQ](/en/faq/)
