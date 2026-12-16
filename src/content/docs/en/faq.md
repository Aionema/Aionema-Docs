---
title: Common questions
description: Troubleshoot startup, sign-in, missing history, model errors, message delivery and picture search.
next: false
---

[Console unavailable](#console-unavailable) · [Missing token](#missing-token) · [Missing history](#missing-history) · [No replies](#no-replies) · [Usage and pictures](#usage-and-pictures)

## Console unavailable

1. Check that the terminal is still running. With the same `AIONEMA_LISTEN`, run `./aionema health` or `.\aionema.exe health` on Windows. For Docker check `docker compose ps` and `docker compose exec -T aionema aionema health`.
2. Use the printed address and port. `127.0.0.1` is the computer you are using. For a server, forward the port over your private connection, for example `ssh -N -L 8787:127.0.0.1:8787 <Your User>@<Your Server>`, then open the local address.
3. For a busy port, change `AIONEMA_LISTEN` on a native install or `AIONEMA_PORT` in Docker. Check whether the existing service is already your bot.

## Missing token

The first startup prints the generated token once. If you provided `AIONEMA_ADMIN_TOKEN` initially, use that original value of at least 24 characters. For Docker check `docker compose logs aionema` privately. Restarting keeps existing credentials.

If you administer the machine, [issue a separate administrator token](/en/chat/). Ordinary administrators lack deployer-only permissions. Preserve the installation and look for the original token or protected backup.

## Missing history

Stop the new process. Check the version, sidebar name and ID. A blank bot or first-run prompt often means you opened another folder.

Check `AIONEMA_DATA` for custom storage. For the alpha.24 launcher, check these defaults.

| System | Launcher folder |
| --- | --- |
| Windows | `%LOCALAPPDATA%\Aionema\0.1.0-alpha.24` |
| macOS | `~/Library/Application Support/Aionema/0.1.0-alpha.24` |
| Linux | `$XDG_DATA_HOME/aionema/0.1.0-alpha.24` / `~/.local/share/aionema/0.1.0-alpha.24` |

Running `serve` directly without a data setting uses `aionema-data` in the working directory. For Docker check the project name, actual mount, write access at `/data` and volume name. Once you find the original directory, [restart](/en/deploy/) and skip creation.

## No replies

| Symptom | First check |
| --- | --- |
| Console works, no incoming platform message | [Callbacks and conversation IDs](/en/platforms/), including account, chat type, topic and signature |
| Message arrives but gets no reply | Look for **In use** under [Models](/en/models/) and check whether the bot is paused |
| Saving works, sending fails | Protocol, base URL, model ID, key and quota. Recheck the binding after edits |
| Only some messages get replies | The Beta RC [reply log](/en/pacing/) distinguishes silence, quiet hours, limits and rejected delivery |
| A button is missing | Check version and account. Some actions require the deployer, an active bot or leaving Research mode |
| A plugin command is ignored | [Check its status](/en/plugins/) and try the full command name |

## Beta RC receives a message without replying

Check the account and registered chats in **Adapters**. For a pending ID, add the chat first and send a new message. **Receive only** blocks replies. Once sending is allowed, verify the Planner is applied under **Models → Tasks**. Open **View steps** under the message to check model results, tools, silence and delivery confirmation. Check this chat’s own quiet hours too.

## Usage and pictures

- **Charges without replies.** Deciding to remain silent can involve a model request. Use Receive only on Beta RC to stop new messages from reaching external services. A temporary pause only affects replies.
- **No image description.** Check static format, size, vision test, applied service, visual consent and remaining quota. Older images require a [separate rebuild](/en/memory/).

## Before asking for help

Include the operating system, version, installation method, last action, expected result and actual error. Redact tokens, keys, messages, pictures, account IDs and private paths. Look for similar reports on [GitHub Issues](https://github.com/Aionema/Aionema/issues).
