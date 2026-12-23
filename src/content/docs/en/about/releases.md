---
title: Beta RC changes and upgrades
description: Find the RC.3 controls and keep the original data directory or Docker volume during an upgrade.
---

This handbook covers [Beta RC.3 (0.1.0-beta.rc.3)](https://github.com/Aionema/Aionema/releases/tag/v0.1.0-beta.rc.3). New users can follow the [quick start](/en/start/). For an existing RC.2 installation, locate its data before replacing the program.

## Upgrade from RC.2

1. **Record the current settings.** Note the name and ID in the sidebar, data folder and port. For Docker, record the project name and the actual source mounted at `/data`. Keep credentials and configuration secure.
2. **Stop and back up.** Stop the native service or [stop the original Compose project](/en/docker/#upgrade-from-rc2). Back up the entire data folder or volume and keep the old program and startup settings. Only one instance may write to the data at a time.
3. **Start RC.3.** Extract the native package into a new program folder. Follow the [OS instructions](/en/deploy/) with `AIONEMA_DATA` set to the original data folder. The new launcher may otherwise select a fresh version directory. For Docker, [reuse the project and mount](/en/docker/#upgrade-from-rc2).
4. **Check the identity.** Verify the version, ID, chats, model roles and source permissions before resuming activity. If asked to create a Life, stop and [locate the original storage](/en/faq/data/). To roll back, pair the old program with the pre-upgrade backup.

If moving from Alpha, keep the old database and use a separate folder or volume for Beta. Do not open an Alpha database directly with Beta.

## New in RC.3

| Task | Where to go |
| --- | --- |
| Pause replies and learning while keeping incoming messages | [Chat settings → Process new messages](/en/webui/chats/#process-new-messages) |
| Adjust image output length and inspect images in quotes | [Models → Tasks → Image understanding](/en/memory/images/) |
| Preview and edit instructions across chats | [Research mode → System prompts](/en/webui/settings/#system-prompts) |
| Export call summaries or authorized details by role | [Logs → Export logs](/en/webui/history/#export-logs) |
| Import a full MaiBot backup and inspect original messages and attachments | [Import from MaiBot](/en/backup/maibot/) |

With image understanding enabled, Planner waits for the current image result. The message trace distinguishes receive-only delivery, deliberate silence and malformed replies. With permission, the bot can look up a name introduced by the same account in another chat.

**Project collaboration.** The [project policy](/en/about/contributing/) prohibits using Anthropic products, including Claude and Claude Code, to obtain, develop, modify, review, test or redistribute Aionema. It covers indirect use. A human must review each revision and submit the pull request personally. AGPLv3 rights are unchanged.

## RC.2 changes

- [Switch Planner or Replyer directly](/en/models/), assign a [dedicated Learner](/en/config/memory/) and configure [web search](/en/models/search/) for direct and group chats.
- [New QQ chats](/en/platforms/qq/) start in receive-only mode. Each group can override [batch size and review probability](/en/pacing/). [Chat settings](/en/webui/chats/) shows what will be removed before clearing a chat.
- [Use local E5 for text embeddings](/en/config/memory/#semantic-text-memory), [edit sticker meanings](/en/memory/images/) and check [MaiBot SDK 2.x support](/en/plugins/) on a plugin’s details page.

## RC.1 foundation

- [Choose a name and persona at first sign-in](/en/config/bot/) or start from a MaiBot backup. Connect [QQ or Telegram](/en/platforms/) from the console.
- Assign an external [Planner and optional Replyer](/en/models/). Set [group pacing](/en/pacing/), recent context and [recall preferences](/en/config/memory/).
- Inspect [long-term memory](/en/memory/), [local ranking, GPU acceleration and reflection](/en/ethos/). Research mode edits live memory. Use an [isolated experiment](/en/webui/memory/) to try a change in a separate copy.
