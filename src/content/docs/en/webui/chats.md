---
title: Chat management
description: Create, switch or pin chats and set custom instructions and context limits.
---

## Create and switch chats

1. Open **Chat**. Use **Filter chats** under **All chats** in the sidebar and select a row. To start another one, use the plus button and choose **New chat → Console chat**.
2. Enter `<Your Chat Name>` in the conversation field. Keep `local` as the platform account, choose group or direct, leave the topic blank and click **Create chat**.
3. [Assign Planner](/en/models/) and send a [test message](/en/start/). You can send another while a reply is pending. Open **View steps** to check the result.
4. Use **Find** or **Ctrl / ⌘ K** to select a conversation by name or search its records. Press **Esc** to return.

For QQ and Telegram, send messages in the original app. A local test stays in the console.

## Process new messages

The switch at the top of **Chat settings** updates **Adapters → Sources & usage** immediately. You do not need to save the settings form.

| Switch | Effect |
| --- | --- |
| On | Process new messages under this chat’s permissions. Model charges may apply. |
| Off for a platform chat | Store incoming messages and attachments locally. Pause planning, replies, learning and plugins. |
| Off for a console chat | Disable the composer. History stays available. |

Turning it off cancels pending replies and commitments and revokes proactive messaging. Turning it on keeps the chat prompt and review probability. It processes only new messages. Reauthorize [proactive messages](/en/initiative/) separately. If receiving is disabled, restore it in **Source access** first. For a temporary pause in speaking only, use [pacing](/en/pacing/).

## Chat-specific settings

Open **Chat settings** beside a sidebar entry or from the conversation. Confirm the account, chat and topic before making changes.

1. In **Overview**, set a title and pin the chat. Both stay in the console. For a different style in this chat, try “Start with the conclusion and list the next steps” in **Chat instructions**. These instructions can contain up to 2,000 characters and go to the model with authorized messages.
2. Leave **Recent context** blank to inherit the default, choose 1–128 for the number of recent lines or use 0 to omit recent lines and the quoted thread. The original history stays intact.
3. Under **Replies**, set intervals, quiet hours or replies only when addressed or quoted. Under **Learning**, pause automatic learning for just this chat. Click **Save changes** and reopen to check which values are inherited. [See the JSON](/en/json/chats/#settings-for-one-chat).
4. **Restore defaults** followed by saving also clears the title, pin and instructions. To reset a single field, clear it or choose inheritance for that field.

## Clear or delete a chat

Back up first. Under **Chat settings → Chat data**, choose an action and review the chat name and counts for messages, learned items, archives and media before confirming. **Clear messages and memories** keeps settings and permissions. **Delete chat** also removes the chat from the sidebar and deletes its settings. Reopening it in Sources & usage starts a new history.

Both actions remove dependent memories, indexes and replies. They cannot be undone. External backups remain.

[Access and usage](/en/webui/access/) · [Pacing](/en/pacing/) · [Call history](/en/webui/history/)
