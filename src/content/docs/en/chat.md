---
title: Sign in and chat
description: Name a new bot, open a conversation, find the source of a reply and manage separate logins.
prev:
  link: /en/start/
  label: Choose an install method
---

## Open the console

Open the address printed at startup, usually [http://127.0.0.1:8787/](http://127.0.0.1:8787/). Paste the first token in **Administrator access token** and select **Sign in**. Keep the token like a password. Sessions last about 12 hours.

- **alpha.24 package.** If you used the [name form](/en/deploy/#name-your-bot), check the saved name and ID in the sidebar.
- **alpha.25 source build with first-run naming.** Sign in to an empty installation as the deployer. Under **Name your Life**, enter `<Your Bot Name>` and choose **Create Life**. Use 1–64 characters. Outer spaces are trimmed. Use a single line without control characters. If you see **Waiting for the deployer to create a Life**, the person who set it up needs to finish this step. Existing bots keep their names.

The console calls one bot a “Life”. Each has its own permanent `LifeId`, even when two names match.

For automation on a build with first-run naming, set `AIONEMA_LIFE_NAME` before the first start. In the Compose directory, set `AIONEMA_LIFE_NAME=<Your Bot Name>` in `.env`. Existing `life.db` files keep their own names. [See the creation JSON](/en/json/#create-a-bot).

## Choose a conversation

1. Open **Chat** and select your local conversation. For another one, choose **New chat → Console chat**.
2. Enter `<Your Chat Name>` in the conversation field. Keep `local` as the platform account, choose group or direct, leave the topic blank and click **Create chat**.
3. Try the [two test messages](/en/start/). Under the reply, choose **View reply sources** and follow the link back to the original message.
4. Use **Find** or **Ctrl / ⌘ K** to select a conversation by name or search its records. Press **Esc** to return.

For QQ and Telegram, send messages in the original app. A local test stays in the console.

## Who sees each change?

| Change | Open | Applies to |
| --- | --- | --- |
| Chat model or vision | [Models](/en/models/) | All current and future chats for this bot |
| Learning and suggestions | [Learning settings](/en/memory/) | Shared switches, records kept by source |
| A temporary pause | [Chat pacing](/en/pacing/) → Pause auto-replies | Selected chat, alpha.25 source build |
| Enable a plugin | [Plugins](/en/plugins/) → Installed | One configuration with separate data by source |
| Export | [Life archive](/en/backup/) | This bot’s chats and memories |

**Pause life** stops the whole bot. Select **Resume Life** to continue.

## Language and appearance

Use **Language & theme** on the sign-in page or sidebar. Choose English or Simplified Chinese, switch between light, dark or system colors, and preview accent, background and sidebar colors before saving. Your preferences stay in this browser. Original messages and names keep their language.

## Give each administrator a separate login

Check that `AIONEMA_DATA` points to the original directory. From the program folder, issue a token to a trusted administrator. On Windows use `.\aionema.exe`. With Docker replace `./aionema` with `docker compose exec aionema aionema`.

```sh
./aionema admin add "<Your Admin Name>"
```

The new token appears once. To end that person’s access, use `./aionema admin revoke "<Your Admin Name>"`. This also invalidates their existing sessions. Keep the original deployer token private.
