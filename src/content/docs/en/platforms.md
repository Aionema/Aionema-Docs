---
title: Platform overview
description: Compare QQ and Telegram connections and register an authorized chat.
---

Check the [console](/en/chat/) and [chat model](/en/models/) first. Select one reception method for the account based on the platform.

| Platform | Console connection | Callback via environment |
| --- | --- | --- |
| [QQ with OneBot v11](/en/platforms/qq/) | Forward WebSocket to a client such as SnowLuma or NapCat | OneBot HTTP actions and events |
| [Telegram](/en/platforms/telegram/) | Long polling from Aionema | Webhook with a public HTTPS callback |

## Adapters

Sign in as the deployer and open **Adapters**. Each platform has one active account. Check the detected bot before selecting chats. Credentials stay on the host. Enter them again after changing the service address.

## Chat registration and permissions

- **QQ** — The first message adds the chat to the sidebar in receive-only mode. Check the account and destination, then select **Enable replies and learning**.
- **Telegram** — Send a private test message, find its ID under **Chat access** and add the chat in receive-only mode. Check the chat type and topic before switching it to **Send & receive** in [Sources & usage](/en/webui/access/).

**Disable** keeps the settings. **Reconnect** uses the saved values. Removing console settings restores any older platform settings still present in the environment. [See the adapter JSON](/en/json/platforms/#adapter-connections).

## Callback environment variables

Use these settings for OneBot HTTP callbacks or Telegram webhooks. For WebSocket or polling, skip to [delivery checks](/en/platforms/#delivery-checks-and-troubleshooting).

Set up just the platform you use. Keep the variable names and replace the placeholders on your own machine.

- **Docker.** Add the relevant lines to the existing `.env` beside `compose.yaml`. Keep the project name, port and mount. Run `docker compose up -d`. Keep the file private.
- **Windows.** In your launch PowerShell, use `$env:AIONEMA_ONEBOT_SELF_ID = "<Your Bot QQ Number>"` for an ordinary value. With [PowerShell 7.1+](https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/read-host#-maskinput), use `$env:AIONEMA_ONEBOT_SECRET = Read-Host -MaskInput` for a secret.
- **macOS / Linux.** In the launch terminal, use `export AIONEMA_ONEBOT_SELF_ID="<Your Bot QQ Number>"` for ordinary values. Supply secrets privately. In Bash, use `read -rs AIONEMA_ONEBOT_SECRET && export AIONEMA_ONEBOT_SECRET`, enter the secret and press Return.

For a native package, [restart](/en/deploy/) in the same terminal with the original `AIONEMA_DATA` and port. The executable does not load a nearby `.env` automatically. Check the account in **Adapters**. [Check the access JSON](/en/json/platforms/#channels-and-permissions).

## Delivery checks and troubleshooting

Send a new message after enabling processing. If the console shows no message, check the connection, account and chat ID. For callbacks, verify the URL and signature too.

If the message arrived, check [Process new messages](/en/webui/chats/) and the active [Planner](/en/models/). Earlier messages are skipped. Check unconfirmed delivery on the platform before resending.
