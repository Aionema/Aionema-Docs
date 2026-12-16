---
title: Connect QQ or Telegram
description: Connect a messaging account, register a chat in the console and check both incoming and outgoing messages.
---

[Try a local chat](/en/chat/) and [choose a model](/en/models/). If the sidebar has **Adapters**, start below. With the alpha.24 package, go to [account settings at startup](#where-the-account-settings-go).

## Beta RC connect an account

Sign in as the deployer and open **Adapters**. Each platform has one active account. Check the detected bot before selecting chats. Credentials stay on the host. Enter them again after changing the service address.

### QQ with a forward connection

1. Sign your bot into SnowLuma, NapCat or another OneBot v11 client. Enable its **forward WebSocket server** and find the protocol, host, port and access token. Aionema connects to this server.
2. In **Adapters → QQ · OneBot v11**, choose WS or WSS and fill in `<Your OneBot Host>` and `<Your Port>` separately. Omit the protocol and port from the host field. Within Docker, `127.0.0.1` is the container itself. Choose a host reachable from Aionema.
3. Start with **Detect automatically** or select your client. Enter the access token. The optional expected QQ ID helps prevent connecting to the wrong account. Click **Test connection**, check the account and click **Save and connect**.
4. For pictures, open **Advanced → Media sources**. Add one permitted origin per line, including only a scheme, host and optional port.

### Telegram long polling

1. Open **Adapters → Telegram Bot API**. Enter the complete Bot Token and keep `https://api.telegram.org` for the official service. Aionema checks for updates itself. A public callback URL is unnecessary for polling.
2. Select **Test connection**, verify the account and click **Save and connect**. Testing only checks the service and account. Aionema leaves existing webhooks intact. If one is active, confirm that you want to retire the old receiver before changing delivery methods. Run one poller per bot.
3. Retry delay defaults to 5 seconds (1–300). Poll timeout defaults to 25 seconds (1–50). To save without starting, choose **Save disabled**.

### Choose the chats to allow

Send a message from a test chat. In **Chat access**, find its pending ID. Unregistered chats appear by ID without storing message text in memory. Click **Add chat**, check the account, chat type and topic, then select **Receive only**. **Send another message after registration.** Once you see it in the right place, allow replies in [Sources & usage](/en/pacing/).

**Disable** keeps the settings. **Reconnect** uses the saved values. Removing console settings restores any older platform settings still present in the environment. [See the adapter JSON](/en/json/#beta-rc-adapters).

## Where the account settings go

The following HTTP callback instructions cover **alpha.24**. For an account already using WebSocket or polling on Beta RC, skip to [troubleshooting delivery](#verify-both-directions).

Set up just the platform you use. Keep the variable names and replace the placeholders on your own machine.

- **Docker.** Add the relevant lines to the existing `.env` beside `compose.yaml`. Keep the project name, port and mount. Run `docker compose up -d`. Keep the file private.
- **Windows.** In your launch PowerShell, use `$env:AIONEMA_ONEBOT_SELF_ID = "<Your Bot QQ Number>"` for an ordinary value. With [PowerShell 7.1+](https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/read-host#-maskinput), use `$env:AIONEMA_ONEBOT_SECRET = Read-Host -MaskInput` for a secret.
- **macOS / Linux.** In the launch terminal, use `export AIONEMA_ONEBOT_SELF_ID="<Your Bot QQ Number>"` for ordinary values. Supply secrets privately. In Bash, use `read -rs AIONEMA_ONEBOT_SECRET && export AIONEMA_ONEBOT_SECRET`, enter the secret and press Return.

For a native package, [restart](/en/deploy/) in the same terminal with the original `AIONEMA_DATA` and port. The executable does not load a nearby `.env` automatically. Check the account in **Platforms**. [Check the access JSON](/en/json/#channels-and-access).

## QQ with OneBot v11

Use a OneBot v11 service already signed in to the intended QQ account, with HTTP actions and HTTP POST events enabled.

```dotenv
AIONEMA_ONEBOT_API_BASE=<Your OneBot HTTP Base URL>
AIONEMA_ONEBOT_SELF_ID=<Your Bot QQ Number>
AIONEMA_ONEBOT_SECRET=<Your Callback Secret>
AIONEMA_ONEBOT_ACCESS_TOKEN=<Your OneBot Access Token>
```

1. Set `API_BASE` to the action service as seen from Aionema, for example `http://127.0.0.1:<Your OneBot Port>` on the same host. `SELF_ID` is the bot’s QQ number. Match `SECRET` on both sides. Omit the `ACCESS_TOKEN` line if your action service requires no authentication.
2. Restart Aionema. In **New chat → QQ · OneBot v11**, enter the bot’s QQ number as the platform account. Enter the group number or contact’s QQ number as the conversation ID. Choose group or direct, leave the topic blank and click **Create chat**.
3. In OneBot, set the HTTP POST destination to `http://127.0.0.1:8787/platforms/onebot` for the same host and enable signing with the matching secret. Across containers, use an address reachable from the sender. The action URL handles outgoing messages. The callback receives incoming ones.
4. Send a message from the registered private chat or mention the bot in the test group. Look for the incoming message in the console and a reply in QQ.

For pictures, `AIONEMA_ONEBOT_MEDIA_ORIGINS` accepts comma-separated allowed origins. For shared files use `AIONEMA_ONEBOT_MEDIA_DIR`. With Docker, mount it read-only and use the container path. [OneBot HTTP events](https://github.com/botuniverse/onebot-11/blob/d4456ee706f9ada9c2dfde56a2bcfc69752600e4/communication/http-post.md)

## Telegram

Prepare your bot token and username, the numeric chat ID and an HTTPS address Telegram can reach. Forward just `/platforms/telegram` and keep the console local.

```dotenv
AIONEMA_TELEGRAM_BOT_TOKEN=<Your Telegram Bot Token>
AIONEMA_TELEGRAM_USERNAME=<Your Bot Username>
AIONEMA_TELEGRAM_WEBHOOK_SECRET=<Your Webhook Secret>
```

1. Use the complete `BOT_TOKEN` and the bot’s `USERNAME`. Generate a separate random `WEBHOOK_SECRET` with letters, digits, underscores or hyphens, up to 256 characters.
2. Restart Aionema. Select **New chat → Telegram Bot API**. For the platform account, enter only the digits before the colon in the token. Use the entire chat ID including any minus sign for the conversation. Choose group or direct. Register each forum topic with its own numeric topic ID.
3. Use a trusted local Bot API tool to call [setWebhook](https://core.telegram.org/bots/api#setwebhook). Replace the address and match `secret_token` to `WEBHOOK_SECRET`. Setting a new webhook replaces the bot’s previous destination.

```json
{
  "url": "https://<Your Public Host>/platforms/telegram",
  "secret_token": "<Your Webhook Secret>",
  "allowed_updates": ["message"]
}
```

4. Use [getWebhookInfo](https://core.telegram.org/bots/api#getwebhookinfo) to check the address and most recent error. Send `/start` and then ordinary text in the registered direct chat. Try an explicit mention in a group. Group privacy settings affect which messages reach the bot.

Set `AIONEMA_TELEGRAM_API_BASE` only for a self-hosted Bot API service.

## Verify both directions

If no new message appears in the console, check the callback, signing secret, account and conversation ID. If messages arrive without replies, check Planner under **Models → Tasks** on Beta RC or **Models → Planning & replies** on alpha.24. Without a model, ordinary platform messages can be received and learned locally.

On the **Beta RC**, start with **Receive only** and switch to **Send & receive** in [Sources & usage](/en/pacing/). On alpha.24, an added chat can use the current model immediately. Start with a test conversation. If a delivery is unconfirmed, check the platform before resending.
