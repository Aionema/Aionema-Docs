---
title: Platforms and messages
description: Check incoming messages, reply decisions and delivery in order.
---

## Message delivery problems

| Symptom | First check |
| --- | --- |
| Console works, no incoming platform message | [Callbacks and conversation IDs](/en/platforms/), including account, chat type, topic and signature |
| Message arrives but gets no reply | Look for **In use** under [Models](/en/models/) and check whether the bot is paused |
| Saving works, sending fails | Protocol, base URL, model ID, key and quota. Recheck the binding after edits |
| Only some messages get replies | The Beta RC [reply log](/en/webui/history/) distinguishes silence, quiet hours, limits and rejected delivery |
| A button is missing | Check version and account. Some actions require the deployer, an active bot or leaving Research mode |
| A plugin command is ignored | [Check its status](/en/plugins/manage/) and try the full command name |

## Incoming messages without replies on Beta RC

Check the account and registered chats in **Adapters**. For a pending ID, add the chat first and send a new message. **Receive only** blocks replies. Once sending is allowed, verify the Planner is applied under **Models → Tasks**. Open **View steps** under the message to check model results, tools, silence and delivery confirmation. Check this chat’s own quiet hours too.

## Disconnected accounts

- **QQ**. Check the OneBot account. For Beta RC check the forward WebSocket port and access token. For alpha.24 check the HTTP callback and signature.
- **Telegram**. Use one receiver for the account, either polling or a webhook. Check the chat ID, minus sign, topic ID and group privacy settings.
- **Unconfirmed delivery**. Check the destination first to avoid sending a duplicate.

[QQ](/en/platforms/qq/) · [Telegram](/en/platforms/telegram/) · [Access and usage](/en/webui/access/)
