---
title: Quick start
description: Install Beta RC.3, create your bot, assign a chat model and check a reply.
---

Choose permanent storage and a chat model. You can start Aionema and sign in before connecting a model. Ordinary replies require an active Planner.

## Installation methods

[Windows](/en/deploy/windows/) · [macOS](/en/deploy/macos/) · [Linux](/en/deploy/linux/) · [Docker](/en/docker/) · [AI-assisted installation](/en/agent/)

Pick one method for [Beta RC.3](https://github.com/Aionema/Aionema/releases/tag/v0.1.0-beta.rc.3). Already installed? Check [changes and upgrades](/en/about/releases/). Before using an assistant, read the [project policy](/en/about/contributing/). It prohibits using Anthropic products to obtain Aionema.

## Versions and naming

1. Start the program, save the first administrator token and [sign in](/en/chat/) to the [local console](http://127.0.0.1:8787/).
2. [Start fresh](/en/config/bot/) with a name you choose or [import from MaiBot](/en/backup/maibot/). Replace placeholders like `<Your Bot Name>` including the brackets. Aster is the project mascot.
3. Note the name and ID in the sidebar. Restart with the same folder or mount. Verify the ID and chats. If prompted to set up again, [locate the original data](/en/faq/data/).

## Local chat test

1. [Add a provider and a model](/en/models/). Under Tasks, apply that model to Planner. Leave Replyer following Planner.
2. Starting fresh creates a local group chat. For a direct test, choose **New chat → Console chat**. Enter `<Your Chat Name>`, keep the account `local` and select **Direct chat** and **Send & receive**. Click **Create chat**.
3. In this chat, check **Process new messages** under Chat settings. Ask “What can I cook with tomatoes and eggs?” Your provider may receive the message and charge for the request.
4. Open the [message trace](/en/webui/history/) to check the model and outcome. For missing replies, see [chat troubleshooting](/en/faq/chat/).

## Models and platforms

Once the local chat works, connect [QQ](/en/platforms/qq/) or [Telegram](/en/platforms/telegram/). Enable replies and learning for one test chat first. Deciding whether to speak in a group can cost money even when the bot stays silent.

## Common tasks

[Group pacing](/en/pacing/) · [Web search](/en/models/search/) · [Long-term memory](/en/memory/) · [Plugins](/en/plugins/) · [FAQ](/en/faq/)
