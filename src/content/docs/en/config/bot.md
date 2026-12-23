---
title: Bot settings
description: Choose a bot name, storage and starting point for a new identity.
---

One bot has one persistent `LifeId` and a name you choose. A new chat adds a conversation to the same bot. For an independent bot, choose a separate empty folder and a free port.

## First-run options

**Start fresh.** Sign in to an empty installation as the deployer. Under **Name your Life**, choose **Start fresh**, enter `<Your Bot Name>` and choose **Create Life**. Use 1–64 characters. Outer spaces are trimmed. Use a single line without control characters. If you see **Waiting for the deployer to create a Life**, the person who set it up needs to finish this step. Existing bots keep their names.

**Import from MaiBot.** [Preview your backup](/en/backup/maibot/#import-during-initial-setup) before creating the bot. For an existing bot, use **Learning → Import files**.

## Persona

At setup, fill in **Initial settings** if desired. Later, sign in as the deployer and go to **Life archive → Persona → Edit persona**. Write a short description, expand **Aliases, habits, speaking style & preferences** and add guidance for groups and direct chats. Save the persona. Put instructions for just one chat in [Chat settings](/en/webui/chats/).

- List up to 16 aliases, one per line, 1–64 characters each. Planner uses context to judge when someone is addressing the bot.
- Likes and dislikes each allow 24 entries of up to 64 characters. Turning off **Let preferences evolve with experience** keeps current preferences and pauses new preference observations. Editing a list resets the corresponding topics to their new starting values.

## Automatic naming

For automation, set `AIONEMA_LIFE_NAME` before the first start. In the Compose directory, set `AIONEMA_LIFE_NAME=<Your Bot Name>` in `.env`. Existing `life.db` files keep their own names. [First sign-in JSON](/en/json/bot/#first-sign-in-and-persona).

When importing a MaiBot backup, leave `AIONEMA_LIFE_NAME` unset and skip `init` so the import choice stays available at first sign-in.

## Identity and storage checks

After startup, check the sidebar name, ID and existing chat. If an unexpected first-run screen appears, check the original storage or mount first. Changing `birth.json` or startup variables leaves existing names unchanged.

[Installation](/en/deploy/) · [Chat management](/en/webui/chats/) · [Creation JSON](/en/json/bot/)
