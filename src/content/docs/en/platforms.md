---
title: Platform overview
description: Compare QQ and Telegram connections and register an authorized chat.
---

Check the [console](/en/chat/) and [chat model](/en/models/) first. Select one reception method for the account based on the platform and installed version.

| Platform | Beta RC console | alpha.24 package |
| --- | --- | --- |
| [QQ with OneBot v11](/en/platforms/qq/) | Forward WebSocket to a client such as SnowLuma or NapCat | OneBot HTTP actions and events |
| [Telegram](/en/platforms/telegram/) | Long polling from Aionema | Webhook with a public HTTPS callback |

## Adapters in Beta RC

Sign in as the deployer and open **Adapters**. Each platform has one active account. Check the detected bot before selecting chats. Credentials stay on the host. Enter them again after changing the service address.

## Chat registration and permissions

Send a message from a test chat. In **Chat access**, find its pending ID. Unregistered chats appear by ID without storing message text in memory. Click **Add chat**, check the account, chat type and topic, then select **Receive only**. **Send another message after registration.** Once you see it in the right place, allow replies in [Sources & usage](/en/webui/access/).

**Disable** keeps the settings. **Reconnect** uses the saved values. Removing console settings restores any older platform settings still present in the environment. [See the adapter JSON](/en/json/platforms/#adapter-connections).

## Environment variables on alpha.24

The following HTTP callback instructions cover **alpha.24**. For an account already using WebSocket or polling on Beta RC, skip to [troubleshooting delivery](/en/platforms/#delivery-checks-and-troubleshooting).

Set up just the platform you use. Keep the variable names and replace the placeholders on your own machine.

- **Docker.** Add the relevant lines to the existing `.env` beside `compose.yaml`. Keep the project name, port and mount. Run `docker compose up -d`. Keep the file private.
- **Windows.** In your launch PowerShell, use `$env:AIONEMA_ONEBOT_SELF_ID = "<Your Bot QQ Number>"` for an ordinary value. With [PowerShell 7.1+](https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/read-host#-maskinput), use `$env:AIONEMA_ONEBOT_SECRET = Read-Host -MaskInput` for a secret.
- **macOS / Linux.** In the launch terminal, use `export AIONEMA_ONEBOT_SELF_ID="<Your Bot QQ Number>"` for ordinary values. Supply secrets privately. In Bash, use `read -rs AIONEMA_ONEBOT_SECRET && export AIONEMA_ONEBOT_SECRET`, enter the secret and press Return.

For a native package, [restart](/en/deploy/) in the same terminal with the original `AIONEMA_DATA` and port. The executable does not load a nearby `.env` automatically. Check the account in **Platforms**. [Check the access JSON](/en/json/platforms/#channels-and-permissions).

## Delivery checks and troubleshooting

If no new message appears in the console, check the callback, signing secret, account and conversation ID. If messages arrive without replies, check Planner under **Models → Tasks** on Beta RC or **Models → Planning & replies** on alpha.24. Without a model, ordinary platform messages can be received and learned locally.

On the **Beta RC**, start with **Receive only** and switch to **Send & receive** in [Sources & usage](/en/webui/access/). On alpha.24, an added chat can use the current model immediately. Start with a test conversation. If a delivery is unconfirmed, check the platform before resending.
