---
title: Bot initialization JSON
description: Create birth.json and review naming and import requests.
sidebar:
  label: Bot initialization
---

See [Bot settings](/en/config/bot/). Replace placeholders and versions using the [current settings](/en/json/).

## Create a bot

For most installations, [sign in and name the bot](/en/config/bot/) or import a backup. The following file is optional for scripted setup with a custom first chat. Choose just one creation method.

[Download the template](/birth.json) or [fill in both names](/en/deploy/#optional-initialization-file). Save as UTF-8 without a BOM and use `aionema-import init "<New Ledger Path>" "<Your Birth File>"` once in fresh storage. [See the optional file setup](/en/deploy/).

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

## First sign-in and persona

When `GET /api/state` returns `setup_required: true`, the deployer can send just `{"name":"<Your Bot Name>"}` or the following profile to `POST /api/setup/life`. On `204` read state again. A second creation returns `409`. For an automated, name-only setup, set `AIONEMA_LIFE_NAME` before first startup. Existing ledgers keep their name.

```json
{
  "name": "<Your Bot Name>",
  "persona": {
    "description": "<Your Persona>",
    "aliases": [
      "<Your Alias>"
    ],
    "behavior": "",
    "style": "<Your Speaking Style>",
    "group_guidance": "",
    "direct_guidance": "",
    "likes": [],
    "dislikes": [],
    "evolve_preferences": true
  }
}
```

Use `group_guidance` and `direct_guidance` for chat-specific behavior by chat type. `aliases`, `likes` and `dislikes` are arrays of strings. Use empty arrays for unused lists. `evolve_preferences` controls preference updates.

To edit an existing persona, read `GET /api/persona`, check `can_change` and post `life`, `version` and the entire edited `profile` to the same endpoint. The object called `persona` at creation becomes `profile` here. Changing a preference list resets the corresponding subjects to their new starting values.

## Import a MaiBot backup

For [first-run ZIP import](/en/backup/maibot/#import-during-initial-setup), leave the database uninitialized. Send the original ZIP as `application/octet-stream` to `POST /api/setup/maibot/inspect`. Review counts, skipped records and `expires_at`. Within the same session and 15-minute window, confirm the name and scope with the user, then send `{"ticket":"<Inspection Ticket>","name":"<Your Bot Name>","confirm":true}` to `POST /api/setup/maibot/create`. To cancel, send only the ticket to `POST /api/setup/maibot/cancel`.

For an existing bot, upload raw ZIP bytes to `POST /api/intake/backup`. Use the returned `upload` as `file.upload` for `POST /api/intake/preview`. Build `mapping` from the chosen source label (`namespace`), current `life`, confirmed chat routes and selected items. Keep the same `file` and `mapping` for `POST /api/intake/apply`. Add the preview’s `ticket` and `review.impact.receipt` as `receipt` only after approval. Re-preview after selection changes.

To track progress, generate a fresh random 32-character hexadecimal `X-Aionema-Progress` value for each operation. While it runs, send the same header and session to `GET /api/intake/progress`. Use the original operation’s result to confirm completion.
