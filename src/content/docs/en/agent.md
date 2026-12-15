---
title: Install with an AI assistant
description: Give a local assistant one instruction to check the machine, confirm storage and test a restart.
prev:
  link: /en/start/
  label: Quick start
next:
  link: /en/chat/
  label: Sign in and chat
---

Copy this into an assistant that can run commands on the target machine.

```text
Read https://docs.aionema.chat/deploy-prompt.md and install Aionema, checking my machine first, confirming my bot name, install method and persistent folder or Docker mount with me, then verifying my data survives a restart.
```

If the assistant cannot open the link, attach [the Markdown instructions](/deploy-prompt.md). Ask it to reply in your language.

## Three choices are yours

- **Names.** Choose what to call your bot and its first local chat.
- **Storage.** Choose a permanent folder that you can find and back up. For Docker, check where the host stores the files mounted at `/data`.
- **Address.** Start on a local port. If the assistant finds an existing installation, review it first.

## Check the result

Review the actual data path or mount. [Try a conversation](/en/chat/), restart with the same settings, and check the name, ID and messages. If the page fails or records seem to be missing, [troubleshoot](/en/faq/) while keeping the files intact.

The assistant should give you the console address, data location, and stop and start instructions. Enter your administrator token and model key locally. [Try a conversation](/en/chat/) before connecting a platform.
