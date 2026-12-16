---
title: Quick start
description: Choose an install method, test a conversation and decide when to connect QQ or Telegram.
---

Start on your own computer. To try the built-in memory example, you can leave the model key and messaging accounts for later.

## Pick an install method

| What you have | Where to start |
| --- | --- |
| A Windows, Mac or Linux computer | [Download a package](/en/deploy/) |
| Docker and a disk you want to use | [Install with Docker](/en/docker/) |
| An AI assistant with access to your computer | [Copy one sentence](/en/agent/) |
| An existing bot | [Sign in](/en/chat/) or [move your data](/en/backup/) |

Choose **a name for your bot** and **a folder for its data**. Aster is the project mascot in the artwork. Replace labels like `<Your Bot Name>` with your own choices, including the angle brackets.

Check the version in the sidebar first. Installation steps use the [alpha.24 package](https://github.com/Aionema/Aionema/releases/tag/v0.1.0-alpha.24). **Beta RC** refers to local candidate `0.1.0-beta.0.rc.1`. If you already have this build, [choose a name or import a backup](/en/chat/#open-the-console), [assign a model](/en/models/#beta-rc-choose-a-model) and [connect an account](/en/platforms/#beta-rc-connect-an-account). Use separate storage for each version.

## Try a conversation

1. Start the program as shown in the installation guide. Copy the first administrator token from the terminal and sign in to the [local console](http://127.0.0.1:8787/).
2. Check the bot’s name and select your local chat. For a reproducible test in local mode, send these two lines as separate messages. They teach the bot a phrase in Chinese and ask what it means.

```text
我们群里“追星”就是一起去山顶看星图
追星是什么意思？
```

3. Look for `一起去山顶看星图` (going up the hill together to look at the star chart). Select **View reply sources** to find the original message.

Stop the program and start the same version with the same folder. If the messages are still there, your storage works. If the chat looks empty, [check the folder and port](/en/faq/).

## Invite your bot to a chat

Open [Models](/en/models/). On alpha.24, select **Use this service**. On Beta RC, test and apply the Planner under **Tasks**. Ask a new question in the console, then [connect QQ or Telegram](/en/platforms/). Start with one private chat. A group can generate billable model requests even when nobody mentions the bot.

Next, [set quiet hours](/en/pacing/) or [check what your bot learned](/en/memory/).
