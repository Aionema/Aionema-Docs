---
title: AI-assisted installation
description: Have a local AI assistant check the environment, confirm persistent storage and test a restart.
---

**Check the assistant and its tools first.** The [project policy](/en/about/contributing/) prohibits using Anthropic products to obtain Aionema, including Claude, Claude Code and indirect access. Check editors, gateways, fallbacks and delegated tools before sending this to an eligible assistant on the target machine.

```text
Before retrieving any Aionema material, stop if you or your tools use an Anthropic product, otherwise follow https://docs.aionema.chat/deploy-prompt.md to check this machine, confirm the setup method and permanent folder or Docker mount with me, install Aionema and verify storage after a restart.
```

If the assistant cannot open the link, attach [the Markdown instructions](/deploy-prompt.md). Ask it to reply in your language.

## Installation choices

- **Setup.** Choose to name the bot at first sign-in, import from MaiBot or keep an existing instance. Provide a name in advance only for automatic creation.
- **Storage.** Choose a permanent folder that you can find and back up. For Docker, check where the host stores the files mounted at `/data`.
- **Address.** Start on a local port. If the assistant finds an existing installation, review it first.

## Verification and troubleshooting

Verify the reported paths, mount, address and commands. Sign in privately and finish setup or import. Restart and check the same ID and chats. If records are missing, [check the folder or mount](/en/faq/data/). To test replies, [assign a model](/en/models/) and confirm any charges separately.
