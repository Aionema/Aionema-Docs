---
title: Bot initialization JSON
description: Create birth.json and review naming and import requests.
sidebar:
  label: Bot initialization
---

See [Bot settings](/en/config/bot/). Replace placeholders and versions using the [current settings](/en/json/).

## Create a bot

[Download the template](/birth.json) or [fill in both names](/en/deploy/#bot-name-and-data-directory). Save as UTF-8 without a BOM and use `aionema-import init "<New Ledger Path>" "<Your Birth File>"` once in fresh storage. [See commands for your system](/en/deploy/).

```json
{
  "name": "<Your Bot Name>",
  "source": "native/chat",
  "grants": [
    {
      "scope": {
        "platform": "console",
        "account": "local",
        "audience": "group",
        "conversation": "<Your Chat Name>",
        "topic": null
      },
      "can_send": true
    }
  ]
}
```

- `name` is your bot’s name. `source` records its origin. Keep `native/chat` for a native installation.
- `grants` contains initial conversations. Here we start only with a local chat. Keep `platform` as `console` and `account` as `local`.
- `conversation` is the chat name. Use `group` or `direct` for `audience` and `null` for no topic. `can_send: true` permits replies in this console chat.

The **local Beta RC** also accepts `AIONEMA_LIFE_NAME` before startup. Alternatively, when `GET /api/state` returns `setup_required: true`, the deployer can `POST /api/setup/life` with `{"name":"<Your Bot Name>"}`. Read state again on success. Existing ledgers ignore the startup name. A second creation returns `409`. Choose one creation method.

## Import a MaiBot backup

On Beta RC, when `setup_required: true`, the deployer can [start from a backup](/en/backup/maibot/#import-during-initial-setup). Send raw ZIP bytes to `POST /api/setup/maibot/inspect` with `Content-Type: application/octet-stream`. Review the counts, omitted records and pending verification. Ask the user to confirm the actual scope of any partial import.

With approval, in the same login within 15 minutes, send `{"ticket":"<Inspection Ticket>","name":"<Your Bot Name>","confirm":true}` to `POST /api/setup/maibot/create`. To cancel, send `{"ticket":"<Inspection Ticket>"}` to `POST /api/setup/maibot/cancel`. Check the state before retrying. Creating an empty bot would consume this first-run opportunity.
