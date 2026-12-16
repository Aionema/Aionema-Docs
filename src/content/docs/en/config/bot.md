---
title: Bot settings
description: Choose a bot name, storage and starting point for a new identity.
---

One bot has one persistent `LifeId` and a name you choose. A new chat adds a conversation to the same bot. For an independent bot, choose a separate empty folder and a free port.

## First-run options

- **alpha.24 package.** If you used the [name form](/en/deploy/#bot-name-and-data-directory), check the saved name and ID in the sidebar.
- **Local Beta RC.** Sign in to an empty installation as the deployer. Under **Name your Life**, choose **Start fresh**, enter `<Your Bot Name>` and choose **Create Life**. Use 1–64 characters. Outer spaces are trimmed. Use a single line without control characters. If you see **Waiting for the deployer to create a Life**, the person who set it up needs to finish this step. Existing bots keep their names.

**Import from MaiBot.** Beta RC offers **Import from MaiBot** on the same screen. [Preview your backup](/en/backup/maibot/#import-during-initial-setup) before creating the bot. For an existing bot, use **Learning → Import files**.

## Automatic naming

For automation on a build with first-run naming, set `AIONEMA_LIFE_NAME` before the first start. In the Compose directory, set `AIONEMA_LIFE_NAME=<Your Bot Name>` in `.env`. Existing `life.db` files keep their own names. [See the creation JSON](/en/json/bot/#create-a-bot).

When importing a MaiBot backup, leave `AIONEMA_LIFE_NAME` unset and skip `init` so the import choice stays available at first sign-in.

## Identity and storage checks

After startup, check the sidebar name, ID and existing chat. If an unexpected first-run screen appears, check the original storage or mount first. Changing `birth.json` or startup variables leaves existing names unchanged.

[Installation](/en/deploy/) · [Chat management](/en/webui/chats/) · [Creation JSON](/en/json/bot/)
