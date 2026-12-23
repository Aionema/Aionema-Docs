---
title: Platforms and messages
description: Check incoming messages, reply decisions and delivery in order.
---

## Message delivery problems

| Symptom | First check |
| --- | --- |
| Console works, no incoming platform message | [Callbacks and conversation IDs](/en/platforms/), including account, chat type, topic and signature |
| Message arrives but gets no reply | Look for an active Planner under [Models](/en/models/) and check whether the bot is paused |
| Saving works, sending fails | Protocol, base URL, model ID, key and quota. Recheck the binding after edits |
| Only some messages get replies | The [reply log](/en/webui/history/) distinguishes silence, quiet hours, limits and rejected delivery |
| A button is missing | Check version and account. Some actions require the deployer, an active bot or leaving Research mode |
| A plugin command is ignored | [Check its status](/en/plugins/manage/) and try the full command name |

## Incoming messages without replies

1. Under **Adapters**, check the account and chat. QQ chats start in receive-only mode. For a pending Telegram ID, add the chat first.
2. Enable [Process new messages](/en/webui/chats/#process-new-messages), check that Planner is active and send a fresh message. Check quiet hours and pauses for this chat.
3. Open **View steps**. Receive-only means the message was stored. Silence means the model chose to wait. For a format error, check the model, output limit and any [custom prompts](/en/webui/settings/#system-prompts). If a reply was generated, check its delivery receipt.

## Disconnected accounts

- **QQ**. Check the OneBot account. Check the forward WebSocket port and access token. For HTTP, check the HTTP callback and signature.
- **Telegram**. Use one receiver for the account, either polling or a webhook. Check the chat ID, minus sign, topic ID and group privacy settings.
- **Unconfirmed delivery**. Check the destination first to avoid sending a duplicate.

[QQ](/en/platforms/qq/) · [Telegram](/en/platforms/telegram/) · [Access and usage](/en/webui/access/)
