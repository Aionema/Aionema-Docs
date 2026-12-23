---
title: QQ (OneBot v11)
description: Set up WebSocket or HTTP for QQ and verify the account and chat.
---

Sign in as the deployer and open **Adapters → QQ · OneBot v11**.

## Forward WebSocket

1. Sign your bot into SnowLuma, NapCat or another OneBot v11 client. Enable its **forward WebSocket server** and find the protocol, host, port and access token. Aionema connects to this server.
2. In **Adapters → QQ · OneBot v11**, choose WS or WSS and fill in `<Your OneBot Host>` and `<Your Port>` separately. Omit the protocol and port from the host field. Within Docker, `127.0.0.1` is the container itself. Choose a host reachable from Aionema.
3. Start with **Detect automatically** or select your client. Enter the access token. The optional expected QQ ID helps prevent connecting to the wrong account. Click **Test connection**, check the account and click **Save and connect**.
4. For pictures, open **Advanced → Media sources**. Add one permitted origin per line, including only a scheme, host and optional port.

### Chat access

Send a test message from QQ. New groups and direct chats appear in the sidebar automatically with **QQ · Receive only**. Use the display name and avatar to find the chat, then verify the account and chat ID. Only authorized originals and attachments are stored. Select **Enable replies and learning**, or turn on [Process new messages](/en/webui/chats/). Send a fresh message to test. No earlier replies will be sent.

### QQ events

In Adapters, open the account’s event settings. These switches start off. Enable only the events you want Planner to see, such as pokes, faces, reactions, withdrawals or mute notices. Select **Save event settings**. These options apply to authorized chats on that account. Withdrawn text stays excluded. The bot cannot speak while muted.

## HTTP callbacks

Use the [environment instructions](/en/platforms/#callback-environment-variables) to supply these values to the launch terminal or Docker.

Use a OneBot v11 service already signed in to the intended QQ account, with HTTP actions and HTTP POST events enabled.

```dotenv
AIONEMA_ONEBOT_API_BASE=<Your OneBot HTTP Base URL>
AIONEMA_ONEBOT_SELF_ID=<Your Bot QQ Number>
AIONEMA_ONEBOT_SECRET=<Your Callback Secret>
AIONEMA_ONEBOT_ACCESS_TOKEN=<Your OneBot Access Token>
```

1. Set `API_BASE` to the action service as seen from Aionema, for example `http://127.0.0.1:<Your OneBot Port>` on the same host. `SELF_ID` is the bot’s QQ number. Match `SECRET` on both sides. Omit the `ACCESS_TOKEN` line if your action service requires no authentication.
2. Restart Aionema. For manual registration, in **New chat → QQ · OneBot v11**, enter the bot’s QQ number as the platform account. Enter the group number or contact’s QQ number as the conversation ID. Choose group or direct, leave the topic blank and click **Create chat**.
3. In OneBot, set the HTTP POST destination to `http://127.0.0.1:8787/platforms/onebot` for the same host and enable signing with the matching secret. Across containers, use an address reachable from the sender. The action URL handles outgoing messages. The callback receives incoming ones.
4. Send a message from the registered private chat or mention the bot in the test group. Look for the incoming message in the console and a reply in QQ.

For pictures, `AIONEMA_ONEBOT_MEDIA_ORIGINS` accepts comma-separated allowed origins. For shared files use `AIONEMA_ONEBOT_MEDIA_DIR`. With Docker, mount it read-only and use the container path. [OneBot HTTP events](https://github.com/botuniverse/onebot-11/blob/d4456ee706f9ada9c2dfde56a2bcfc69752600e4/communication/http-post.md)

## Verification and troubleshooting

Send a new message from the registered chat. Check its arrival in the console, then the reply on the platform. Check the client login, port and connection direction if messages are missing.

[Chat permissions](/en/webui/access/) · [Troubleshoot delivery](/en/faq/chat/) · [Connection JSON](/en/json/platforms/)
