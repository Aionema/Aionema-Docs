---
title: AI-assisted installation
description: Have a local AI assistant check the environment, confirm persistent storage and test a restart.
---

Copy this into an assistant that can run commands on the target machine.

```text
Read https://docs.aionema.chat/deploy-prompt.md and install Aionema, checking my machine first, confirming my bot name, install method and persistent folder or Docker mount with me, then verifying my data survives a restart.
```

If the assistant cannot open the link, attach [the Markdown instructions](/deploy-prompt.md). Ask it to reply in your language.

## Installation choices

- **Names.** Choose what to call your bot and its first local chat.
- **Storage.** Choose a permanent folder that you can find and back up. For Docker, check where the host stores the files mounted at `/data`.
- **Address.** Start on a local port. If the assistant finds an existing installation, review it first.

## Verification and troubleshooting

Check the program path, storage, console address and commands the assistant reports. Enter the token yourself in the console, then [test a conversation](/en/start/). Restart with the same settings and check the name, ID and messages. If records are missing, [check the folder or mount](/en/faq/data/) and preserve the original files.
