---
title: Telegram
description: Set up polling or a Telegram webhook and register a chat or topic.
---

On Beta RC sign in as the deployer and open **Adapters → Telegram Bot API**. On alpha.24 follow the callback instructions below.

## Long polling on Beta RC

1. Open **Adapters → Telegram Bot API**. Enter the complete Bot Token and keep `https://api.telegram.org` for the official service. Aionema checks for updates itself. A public callback URL is unnecessary for polling.
2. Select **Test connection**, verify the account and click **Save and connect**. Testing only checks the service and account. Aionema leaves existing webhooks intact. If one is active, confirm that you want to retire the old receiver before changing delivery methods. Run one poller per bot.
3. Retry delay defaults to 5 seconds (1–300). Poll timeout defaults to 25 seconds (1–50). To save without starting, choose **Save disabled**.

### Chat access

When the account is identified, send a test message from a private chat. In **Chat access**, select **Add chat**, check the account and chat ID and choose **Receive only**. Send a new message before enabling replies.

## Webhooks on alpha.24

Use the [environment instructions](/en/platforms/#environment-variables-on-alpha24) to supply these values to the launch terminal or Docker.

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

## Verification and troubleshooting

Send a new message from the registered chat. Check its arrival in the console, then the reply on the platform. If polling disconnects, check for an active webhook or another poller. Verify the topic ID for forum messages.

[Chat permissions](/en/webui/access/) · [Troubleshoot delivery](/en/faq/chat/) · [Connection JSON](/en/json/platforms/)
