---
title: Platforms and access JSON
description: Test connections, register chats and change message permissions.
sidebar:
  label: Platforms and access
---

See [Platform overview](/en/platforms/). Replace placeholders and versions using the [current settings](/en/json/).

## Adapter connections

As the deployer, read `GET /api/connections`. Use the top-level `life` and the platform’s own `version` from `items`. Both examples test the connection and account using the actual service. [Check the endpoint and account first](/en/platforms/#adapters-in-beta-rc).

**QQ** uses `POST /api/connections/onebot`. Combine protocol, host and port in `endpoint`. The `client_type` options are `auto`, `snowluma`, `napcat` and `onebot_v11`. Set `expected_account` to the bot’s numeric QQ ID or leave it empty. Omit `token` for a new connection without authentication.

```json
{
  "life": "<Life ID>",
  "version": 0,
  "action": "test",
  "config": {
    "endpoint": "wss://<Your OneBot Host>:<Your Port>/",
    "client_type": "auto",
    "expected_account": "<Your Bot QQ Number>",
    "token": "<Your OneBot Access Token>",
    "reconnect_seconds": 5,
    "media_origins": []
  }
}
```

**Telegram** uses `POST /api/connections/telegram` and the full Bot Token. `poll_timeout` is the wait per poll in seconds. `reconnect_seconds` is the retry delay.

```json
{
  "life": "<Life ID>",
  "version": 0,
  "action": "test",
  "config": {
    "endpoint": "https://api.telegram.org",
    "token": "<Your Telegram Bot Token>",
    "poll_timeout": 25,
    "reconnect_seconds": 5
  }
}
```

After testing, confirm the user’s intent. Change `action` to `connect` to save and connect, or `save` to save with the connection disabled. For `reconnect` or `disconnect` send just `life`, the latest `version` and `action`. Check account status again before registering chats.

## Channels and permissions

This example adds a Telegram direct chat on the **Beta RC**. `POST /api/rooms` takes `state.life` and `state.operator.name`. Keep the numeric bot `account` and platform `conversation` ID as strings. For QQ use `onebot`. Groups use `direct: false`. A Telegram forum topic has its own numeric string `topic`.

```json
{
  "life": "<Life ID>",
  "expected_operator": "<Operator Name>",
  "platform": "telegram",
  "account": "<Bot Account ID>",
  "conversation": "<Telegram Chat ID>",
  "direct": true,
  "topic": null,
  "mode": "receive_only"
}
```

Alpha.24 has no `mode`, `life` or `expected_operator` fields on this form. Registered chats can immediately use the current model settings. Defer registration if you need receive-only access.

To change an existing source, find the row’s `id` and `version` in `sources[]` from `GET /api/sources`. Send the following to `POST /api/sources/<Room ID>`. Use `active`, `receive_only` or `disabled`. [Review the consequences first](/en/pacing/).

```json
{
  "life": "<Life ID>",
  "version": 0,
  "mode": "receive_only"
}
```
