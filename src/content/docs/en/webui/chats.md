---
title: Chat management
description: Create, switch or pin chats and set custom instructions and context limits.
---

## Create and switch chats

1. Open **Chat**. On Beta RC, use **Filter chats** under **All chats** in the sidebar and select a row. On alpha.24, use **Current conversation**. To start another one, use the plus button and choose **New chat → Console chat**.
2. Enter `<Your Chat Name>` in the conversation field. Keep `local` as the platform account, choose group or direct, leave the topic blank and click **Create chat**.
3. Try the [two test messages](/en/start/). Under the reply, choose **View reply sources** and follow the link back to the original message.
4. Use **Find** or **Ctrl / ⌘ K** to select a conversation by name or search its records. Press **Esc** to return.

For QQ and Telegram, send messages in the original app. A local test stays in the console.

## Chat-specific settings

Open **Chat settings** beside a sidebar entry or from the conversation. Confirm the account, chat and topic before making changes.

1. In **Overview**, set a title and pin the chat. Both stay in the console. For a different style in this chat, try “Start with the conclusion and list the next steps” in **Chat instructions**. These instructions can contain up to 2,000 characters and go to the model with authorized messages.
2. Leave **Recent context** blank to inherit the default, choose 1–12 for the number of recent lines or use 0 to omit recent lines and the quoted thread. The original history stays intact.
3. Under **Replies**, set intervals, quiet hours or replies only when addressed or quoted. Under **Learning**, pause automatic learning for just this chat. Click **Save changes** and reopen to check which values are inherited. [See the JSON](/en/json/chats/#settings-for-one-chat).
4. **Restore defaults** followed by saving also clears the title, pin and instructions. To reset a single field, clear it or choose inheritance for that field.

[Access and usage](/en/webui/access/) · [Pacing](/en/pacing/) · [Call history](/en/webui/history/)
