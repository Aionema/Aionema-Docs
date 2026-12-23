---
title: Configuration overview
description: Find the correct settings, their scope and when changes apply.
---

After installation, [sign in to the console](/en/chat/). Configure and check the chat model before connecting a platform. Enable optional features as needed.

[Web search](/en/models/search/) and [system prompts](/en/webui/settings/#system-prompts) apply to all chats. Use [Chat settings](/en/webui/chats/) for a single conversation.

## Setup order

- [Bot settings](/en/config/bot/) — Choose a name, initial data and storage.
- [Model setup](/en/models/) — Add a provider and assign planning and replies.
- [Model parameters](/en/models/parameters/) — Adjust output length, timeouts and reasoning summaries.
- [Memory settings](/en/config/memory/) — Manage learning switches, semantic search and local ranking.
- [Messaging platforms](/en/platforms/) — Connect accounts and authorize individual chats.

## Settings and scope

| Change | Open | Applies to |
| --- | --- | --- |
| Chat model or vision | [Models](/en/models/) | All current and future chats for this bot |
| Learning and suggestions | [Learning settings](/en/config/memory/) | Shared defaults. Pause learning for a single chat if needed |
| A temporary pause | [Chat pacing](/en/pacing/) → Pause auto-replies | Selected chat |
| Enable a plugin | [Plugins](/en/plugins/) → Installed | One configuration with separate data by source |
| Export | [Life archive](/en/backup/) | This bot’s chats and memories |

**Pause life** stops the whole bot. Select **Resume Life** to continue.

## Saving and restarting

Most changes require Save or Apply. **Process new messages** changes source permissions immediately. Testing a model checks its response. Applying it affects new messages. Restart after changing startup addresses, directories or platform credentials. After editing Docker `.env`, run `docker compose up -d`.

[JSON reference](/en/json/) · [Chat management](/en/webui/chats/) · [Console preferences](/en/webui/settings/)
