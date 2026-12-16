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
- **Local Beta RC.** Sign in to an empty installation as the deployer. Under **Name your Life**, choose **Start fresh**, enter `<Your Bot Name>` and choose **Create Life**. Use 1–64 characters. Outer spaces are trimmed. Use a single line without control characters. If you see **Waiting for the deployer to create a Life**, the person who set it up needs to finish this step. Existing bots keep their names.

**Bringing old records?** Beta RC offers **Import from MaiBot** on the same screen. [Preview your backup](/en/backup/#beta-rc-import-maibot-at-first-sign-in) before creating the bot. For an existing bot, use **Learning → Import files**.

The console calls one bot a “Life”. Each has its own permanent `LifeId`, even when two names match.

For automation on a build with first-run naming, set `AIONEMA_LIFE_NAME` before the first start. In the Compose directory, set `AIONEMA_LIFE_NAME=<Your Bot Name>` in `.env`. Existing `life.db` files keep their own names. [See the creation JSON](/en/json/#create-a-bot).

## Choose a conversation

1. Open **Chat**. On Beta RC, use **Filter chats** under **All chats** in the sidebar and select a row. On alpha.24, use **Current conversation**. To start another one, use the plus button and choose **New chat → Console chat**.
2. Enter `<Your Chat Name>` in the conversation field. Keep `local` as the platform account, choose group or direct, leave the topic blank and click **Create chat**.
3. Try the [two test messages](/en/start/). Under the reply, choose **View reply sources** and follow the link back to the original message.
4. Use **Find** or **Ctrl / ⌘ K** to select a conversation by name or search its records. Press **Esc** to return.

For QQ and Telegram, send messages in the original app. A local test stays in the console.

## Beta RC chat settings

Open **Chat settings** beside a sidebar entry or from the conversation. Confirm the account, chat and topic before making changes.

1. In **Overview**, set a title and pin the chat. Both stay in the console. For a different style in this chat, try “Start with the conclusion and list the next steps” in **Chat instructions**. These instructions can contain up to 2,000 characters and go to the model with authorized messages.
2. Leave **Recent context** blank to inherit the default, choose 1–12 for the number of recent lines or use 0 to omit recent lines and the quoted thread. The original history stays intact.
3. Under **Replies**, set intervals, quiet hours or replies only when addressed or quoted. Under **Learning**, pause automatic learning for just this chat. Click **Save changes** and reopen to check which values are inherited. [See the JSON](/en/json/#settings-for-one-chat).
4. **Restore defaults** followed by saving also clears the title, pin and instructions. To reset a single field, clear it or choose inheritance for that field.

## Follow one message

In Beta RC, click **View steps** under the message. Check the model, tools, decision and delivery status. **Delivered** indicates an acknowledged receipt. Expand a **Model call** to see any text or summary the provider explicitly returned. “The provider supplied no public reasoning text” means this call did not include an explanation. With OpenAI Responses or Gemini you can [request summaries for future messages](/en/models/#request-a-reasoning-summary).

The console retains up to 256 recent turns, with 4,096 bytes per model explanation. A truncation label marks shortened text. Older messages can outlast their details. Life archives exclude these records. [Look up a turn](/en/json/#settings-for-one-chat).

### See what the bot recalled

Under **View steps → Memory recall**, check what was found and what reached the model.

| Label | Meaning |
| --- | --- |
| Automatic recall | Looks for relevant memories using the question or surrounding context |
| Tool query | The model requested an extra lookup, for example to check a person, promise, date or source |
| Injected | The record was included in the input sent to the model |
| Explicitly cited | The model identified this record in its response |

Two injected records and one explicit citation mean the model received both and named one. The record leaves the influence of the second item unknown. A search can return nothing if evidence is missing, the person is unclear or you asked to skip the topic. [Check the original memory](/en/memory/#find-something-you-discussed-earlier).

## Who sees each change?

| Change | Open | Applies to |
| --- | --- | --- |
| Chat model or vision | [Models](/en/models/) | All current and future chats for this bot |
| Learning and suggestions | [Learning settings](/en/memory/) | Shared defaults. Beta RC can pause learning for one chat |
| A temporary pause | [Chat pacing](/en/pacing/) → Pause auto-replies | Selected chat, Beta RC |
| Enable a plugin | [Plugins](/en/plugins/) → Installed | One configuration with separate data by source |
| Export | [Life archive](/en/backup/) | This bot’s chats and memories |

**Pause life** stops the whole bot. Select **Resume Life** to continue.

## Language and appearance

On Beta RC, **Web interface** in the sidebar opens `#/preferences`. **Life archive** has a separate page at `#/life-archive`. In **Web interface**, choose a typeface, text size and spacing. Try **Large** and **Comfortable** for longer conversations, or **Compact** to see more at once. Preview your changes and choose **Save** or **Cancel**. Changing the language refreshes the page.

On alpha.24, use **Language & theme** on the sign-in page or sidebar. Choose English or Simplified Chinese, switch between light, dark or system colors, and preview accent, background and sidebar colors before saving. Your preferences stay in this browser. Original messages and names keep their language.

## Give each administrator a separate login

Check that `AIONEMA_DATA` points to the original directory. From the program folder, issue a token to a trusted administrator. On Windows use `.\aionema.exe`. With Docker replace `./aionema` with `docker compose exec aionema aionema`.

```sh
./aionema admin add "<Your Admin Name>"
```

The new token appears once. To end that person’s access, use `./aionema admin revoke "<Your Admin Name>"`. This also invalidates their existing sessions. Keep the original deployer token private.
