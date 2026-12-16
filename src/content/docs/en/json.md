---
title: Web UI settings in JSON
description: Tell birth.json apart from environment variables and console requests. Look up fields for models, learning, plugins and permissions.
prev:
  link: /en/models/
  label: Model settings in the console
---

## Where each setting lives

| Goal | Change it here | What happens |
| --- | --- | --- |
| Name a new bot | [First sign-in](/en/chat/) or one-time `birth.json` | Stored in `life.db`. Editing the file later leaves the name unchanged |
| Change storage, port or platform credentials | [Launch environment](/en/deploy/) or [Docker](/en/docker/) | Restart the program or run Compose `up -d` |
| Set models, learning, pictures or plugins | Corresponding console form | Saved locally for subsequent requests |

You can save `birth.json` and the [local reranking configuration](#text-memory-and-local-reranking) as files. The other examples show console requests. Use the corresponding controls and let Aionema manage `life.db` and `console.db`.

### Follow one save in the browser

Sign in locally, open the browser’s Network panel and filter for `/api/`. Save an intended change in Learning settings. Inspect the request payload and response, then reopen the form. Remove keys, tokens, cookies and conversation data before sharing anything.

### Read and write order for assistants

1. Use an authorized local console session. If a separate login is needed, `POST /api/login` takes `{"token":"<Your Administrator Token>"}`. Supply it privately on the host. Keep the resulting session cookie locally. Use `X-Aionema-Request: console` and, for JSON, `Content-Type: application/json` on the confirmed console origin.
2. `GET /api/state` first. Check program `version`, `operator.name`, `operator.owner`, `life`, `name` and `rooms[]`. Use `rooms[].id` for a local room ID and `scope.conversation` for the platform ID. Replace all angle-bracketed placeholders.
3. Read the specific resource. **Numeric versions below are examples.** Use the integer from that resource. Preserve fields outside the intended change. Show the difference, scope, recipients and costs before saving. Obtain consent before authorizing services, downloads, sending or clearing data.
4. Read back the result. `204` means success without a body. For `401` sign in again, for `403` check permissions and headers, and for `409` reread and review the conflict. After a timeout check the outcome before retrying. End a separate session with `POST /api/logout`.

## Create a bot

[Download the template](/birth.json) or [fill in both names](/en/deploy/#name-your-bot). Save as UTF-8 without a BOM and use `aionema-import init "<New Ledger Path>" "<Your Birth File>"` once in fresh storage. [See commands for your system](/en/deploy/).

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

### Create from a MaiBot backup

On Beta RC, when `setup_required: true`, the deployer can [start from a backup](/en/backup/#beta-rc-import-maibot-at-first-sign-in). Send raw ZIP bytes to `POST /api/setup/maibot/inspect` with `Content-Type: application/octet-stream`. Review the counts, omitted records and pending verification. Ask the user to confirm the actual scope of any partial import.

With approval, in the same login within 15 minutes, send `{"ticket":"<Inspection Ticket>","name":"<Your Bot Name>","confirm":true}` to `POST /api/setup/maibot/create`. To cancel, send `{"ticket":"<Inspection Ticket>"}` to `POST /api/setup/maibot/cancel`. Check the state before retrying. Creating an empty bot would consume this first-run opportunity.

## Beta RC providers, models and roles

Follow [the console steps](/en/models/#beta-rc-choose-a-model). Save the connection and model first, then test and apply the assignment.

1. As the deployer, read `life`, `providers` and `models` from `GET /api/model-library`. Create a provider with `POST /api/model-library/provider`. Replace the label, URL and key privately on the host.

```json
{
  "life": "<Life ID>",
  "name": "<Your Provider Name>",
  "provider": "openai_compatible",
  "base_url": "<Your API Base URL>",
  "key": "<Your API Key>",
  "clear_key": false,
  "defaults": {
    "timeout_seconds": 60
  }
}
```

2. Find the new provider in `providers`. Use its `id` and `generation` as `provider_id` and `provider_generation` for `POST /api/model-library/model`. This model shares the provider’s credential.

```json
{
  "life": "<Life ID>",
  "provider_id": "<Provider ID>",
  "provider_generation": "<Provider Generation>",
  "name": "<Your Model Label>",
  "model": "<Your Model ID>",
  "chat_token_field": null,
  "overrides": {}
}
```

3. `GET /api/model-tasks/chat` returns `planner`, `replyer` and `profiles`. Take `planner.version` and the selected model’s `name` and `generation`. Testing through `POST /api/model-tasks/chat/probe` makes a model request.

```json
{
  "life": "<Life ID>",
  "role": "planner",
  "version": 0,
  "name": "<Your Model Label>",
  "generation": "<Model Generation>"
}
```

4. Verify the returned model and sample. For an initial selection, submit the `role`, `version` and `probe_id` from that test to `POST /api/model-tasks/chat/bind`. Read back `planner.valid`. Use **Compare and switch** for an existing Planner.

```json
{
  "life": "<Life ID>",
  "role": "planner",
  "version": 0,
  "probe_id": "<Successful Probe ID>"
}
```

For a separate Replyer use `role` of `replyer` in both requests, `replyer.version` and that role’s own test result. To follow Planner again, send `role` of `replyer`, current `life` and `version`, and `probe_id: null` to the binding endpoint. First confirm which services may receive messages.

## Save and select a model

This single-form flow covers alpha.24. For Beta RC use the provider and model library steps above.

**Add service → Save service** uses `POST /api/profiles`. Check existing labels in `profiles.items` from `GET /api/state` first.

```json
{
  "name": "<Your Profile Name>",
  "config": {
    "provider": "openai_compatible",
    "model": "<Your Model ID>",
    "base_url": "<Your API Base URL>",
    "max_output_tokens": 1024,
    "timeout_seconds": 60
  },
  "key": "<Your API Key>"
}
```

`name` is a local label. `config.model` is the provider’s exact model ID. Choose `openai`, `openai_compatible`, `deepseek`, `qwen` or `gemini`. Compatible endpoints and Qwen require `base_url`. [Check your protocol](/en/models/). `key` goes alongside `config`. Use `null` only for a compatible service without authentication. The console rejects `api_key_env`. Saving under an existing name replaces that profile and key.

**Use this service** calls `POST /api/profiles/active`. Get `binding.version` from `GET /api/rooms/<Room ID>/binding`. This first selection affects the entire bot. For an existing selection, [compare before switching](/en/models/).

```json
{
  "room": "<Room ID>",
  "name": "<Your Profile Name>",
  "version": 0
}
```

## Parameters and model tasks

Read `GET /api/model-tuning` and POST to the same URL with the current `life`, `version` and desired overrides. This example adjusts temperature and timeout for chat.

```json
{
  "life": "<Life ID>",
  "version": 0,
  "task": "chat",
  "values": {
    "temperature": 0.5,
    "timeout_seconds": 55
  }
}
```

`values` replaces the whole row. Fields are `temperature`, `top_p`, `max_output_tokens`, `timeout_seconds` and `reasoning_effort`. Omission restores inheritance. For a profile override replace `task` with both `name` and `generation`. The add-service form uses `config.reasoning.effort` instead.

To override a specific model in one role on Beta RC, keep `task` and include that model’s `name`, `generation` and full row of `values`. Tuning uses `chat` for Planner and `replyer` for a separate Replyer. Role assignment uses `planner` or `replyer`.

For task assignment read `GET /api/model-tasks`. Take the task’s `version` from `items` and the service `name` and `generation` from `profiles`. Tasks are `vision`, `text_embedding` and `image_embedding`. A test at `POST /api/model-tasks/probe` may incur charges.

```json
{
  "life": "<Life ID>",
  "task": "vision",
  "version": 0,
  "name": "<Your Vision Profile>",
  "generation": "<Profile Generation>"
}
```

Check that the matching task has `last.probe` and an empty `last.error`. Verify the profile and generation. Use the latest task `version` and `last.id` for `POST /api/model-tasks/bind`. Read back `binding.valid`.

```json
{
  "life": "<Life ID>",
  "task": "vision",
  "version": 1,
  "probe_id": "<Successful Probe ID>"
}
```

### Reasoning summary

On Beta RC, the [Reasoning summary setting](/en/models/#request-a-reasoning-summary) maps to `reasoning_summary` for OpenAI Responses and Gemini chat. Use `true` to request a summary, `false` to explicitly skip the request, or omit the field to inherit. With no setting at any level, requests default to off.

| Scope | Field |
| --- | --- |
| Provider defaults | `defaults.reasoning_summary` |
| Model library | `overrides.reasoning_summary` |
| Planner or separate Replyer override | `values.reasoning_summary` with `task` set to `chat` or `replyer`, respectively |

This example requests summaries for one model in the Planner role. Read `GET /api/model-tuning` first. Replace the version and model identifiers, preserve any other fields in that model’s `role_overrides.chat`, then POST to the same path.

```json
{
  "life": "<Life ID>",
  "version": 0,
  "task": "chat",
  "name": "<Your Model Label>",
  "generation": "<Model Generation>",
  "values": {
    "reasoning_summary": true
  }
}
```

Check `effective.chat.reasoning_summary` on the matching model after saving. To restore inheritance, remove only that field from the full `values` row. Vision and embedding tasks reject this option.

## Learning settings

Read `GET /api/learning-settings` and save with `POST /api/learning-settings`. Beta RC covers expressions (`expression`), slang (`jargon`), stickers (`sticker`), people (`person`) and memories (`memory`). `learn` controls automatic learning and `use` controls suggestions. This example turns off slang suggestions. Keep current values for every other field. Alpha.24 uses the first three pairs.

```json
{
  "version": 0,
  "settings": {
    "expression": {
      "learn": true,
      "use": true
    },
    "jargon": {
      "learn": true,
      "use": false
    },
    "sticker": {
      "learn": true,
      "use": true
    },
    "person": {
      "learn": true,
      "use": true
    },
    "memory": {
      "learn": true,
      "use": true
    }
  }
}
```

## Text memory and local reranking

In Beta RC, [search the selected chat](/en/memory/#find-something-you-discussed-earlier) with `GET /api/rooms/<Room ID>/long-term`. Optional parameters include `q` for search text, `kind` for categories such as `timeline`, `social` or `disputed`, and `history=true` for older versions. Explore a record’s graph under `/graph` on that path. URL-encode text and IDs. Browsing and rebuilding the local index keep the query on this device.

### Enable text embeddings in one chat

As deployer, read `GET /api/rooms/<Room ID>/text-memory`. Check `life`, `room`, `active` and the recipient `service`. Take the current settings token from `status.token`. Apply a text embedding model under Tasks first. After the user approves [sending new material from this chat](/en/models/#find-text-by-meaning), POST to the same path.

```json
{
  "life": "<Life ID>",
  "token": "<Text Memory Token>",
  "confirm": true,
  "change": {
    "action": "enable",
    "daily_limit": 50
  }
}
```

Earlier memories require a separate preview. This example selects the 20 most recent eligible records. Use the latest `status.token`.

```json
{
  "life": "<Life ID>",
  "token": "<Text Memory Token>",
  "confirm": false,
  "change": {
    "action": "preview",
    "limit": 20
  }
}
```

Check the recipient and the record and byte counts in `status.preview`. Once the user approves this batch, replace `change` with `{"action":"start","limit":20,"receipt":"<Preview Receipt>"}`. Keep the original limit, use `status.preview.receipt` and the latest token, and set `confirm` to `true`.

**Process next batch** posts `life`, the latest `token` and `confirm: true` to `/api/rooms/<Room ID>/text-memory/step`, omitting `change`. Each click advances up to eight jobs. Read the status again after a pause, failure, quota limit or conflict. Permission for new messages leaves older messages subject to separate consent.

### Import a local reranking file

This file goes into **Local semantic reranking → Import JSON**. Replace `<Your Ranking Name>` including the brackets with a label of up to 64 characters. Use letters, numbers, spaces, hyphens, underscores and periods. Save as UTF-8, up to 8 KiB.

```json
{
  "schema": "aionema-local-reranker-v1",
  "name": "<Your Ranking Name>",
  "version": 1,
  "weights": {
    "bm25": 2,
    "semantic": 2,
    "coverage": 3,
    "neighbors": 1,
    "channels": 1
  }
}
```

Keep `schema` unchanged and use a positive integer for `version`. The five weights control lexical relevance, semantic similarity, query coverage, neighbor coverage and channel support, respectively. Use integers from 0 to 100 and at least one positive value. Review the weights before choosing **Confirm and enable**.

The console reads `life` and `revision` from `GET /api/local-reranker`. To preview, POST to the same path with `action: "preview"` inside `change`. Set `change.config` to the complete file serialized as a JSON **string**. With the user’s approval, change the action to `apply`, preserve that exact string and copy `preview.sha256` to `change.sha256`.

## Personality in memory ranking

Read `GET /api/memory-ranker` as the deployer. Check `can_change`, `availability` and `weights`. Copy `life` and all three versions from that response. After the user chooses [rule adjustment](/en/ethos/#does-personality-change-recall-order) and confirms, POST to the same path.

```json
{
  "life": "<Life ID>",
  "version": 0,
  "model_version": 1,
  "personality_version": 1,
  "mode": "rules",
  "confirm": true
}
```

Choose `disabled` (default), `rules` or `observe` for `mode`. Check `effective` after saving. Observation needs a verified local ranking package and the corresponding `package_token` returned by the host. Missing assets or permissions leave base ranking in use. Keep unavailable scores empty.

## Visual memory and personality

The deployer reads and writes `/api/visual-memory`. This example assumes chat and vision services are assigned and the user explicitly approved sending group pictures. Get `token` from the latest visual settings response. It is separate from the login token.

```json
{
  "life": "<Life ID>",
  "version": 0,
  "token": "<Visual Settings Token>",
  "enabled": true,
  "semantic": false,
  "image_semantic": false,
  "allow_direct": false,
  "daily_limit": 100,
  "confirm": true
}
```

`semantic` enables text search by meaning, `image_semantic` enables visual similarity, `allow_direct` includes private chats and `daily_limit` caps daily calls. Set `confirm: true` only after reviewing the services, scope and clearing effects with the user.

Read and write `/api/personality` using the returned `life`, `version` and `model_version`. This example assumes installed assets, explicit consent and no pending continuation. `download: false` requests no download. For pending continuity, [choose in the console](/en/ethos/).

```json
{
  "life": "<Life ID>",
  "version": 0,
  "model_version": 1,
  "enabled": true,
  "download": false
}
```

## Plugin settings

Get the installed item’s `key` and `version_token` from `GET /api/plugins`. This is the [Starlight plugin](/en/plugins/) configuration sent to `POST /api/plugins/manage`. Check other plugins for their own fields.

```json
{
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>",
  "action": "configure",
  "config": {
    "greeting": "<Your Greeting>",
    "step": 1,
    "show_count": true
  }
}
```

`greeting` is the greeting, `step` is the increment and `show_count` displays the count. `configure` saves the settings. Enabling or removing a plugin takes separate confirmation.

### Plugin versions and data

**Beta RC.** Read `GET /api/plugins?view=installed` and take `key` and `version_token` from the matching item. [Review update](/en/plugins/#check-what-will-change) can send the following to `POST /api/plugins/review`.

```json
{
  "action": "update",
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>"
}
```

Review the versions, permissions and `storage`. Check `expires_in_seconds`. A preview lasts up to 15 minutes. Its single-use `review_id` belongs to that login, bot and operation. If the user confirms an update with existing data and `storage.can_keep` is `true`, send the following to `POST /api/plugins/manage`.

```json
{
  "action": "update",
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>",
  "review_id": "<Review ID>",
  "data_policy": "keep",
  "confirm": true
}
```

- To roll back, set `action` to `rollback` in both requests and use the new rollback `review_id`. Both operations leave the plugin disabled. Read back the state and check settings before authorizing it separately.
- Omit `data_policy` when there is no stored data. For existing data, use `keep` to continue or `clear` only with explicit permission for permanent deletion. Stop if keeping data is unavailable. Recheck state if a review expires or the outcome is uncertain.
- Uninstall with `action: "remove"`, current `key` and `version_token`, and `confirm: true`. Choose `data_policy` when data exists. `keep` retains only per-chat plugin data. Disabling uses `action: "disable"` without a data policy.

For reinstallation, take the selected copy’s `token` from the matching marketplace item’s `restorable[]`. **Install and restore** sends the following to `POST /api/plugins/manage`. The source, version and contents must match. Use the current marketplace item’s key and version token.

```json
{
  "action": "install",
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>",
  "data_policy": "restore",
  "restore_token": "<Selected Retained Data Token>",
  "confirm": true
}
```

### Plugin health

**Beta RC.** As the deployer, read `health` and `has_history` from the matching item in `GET /api/plugins`. Opening [Call and management history](/en/plugins/#when-a-command-gets-no-reply) sends these two fields to `POST /api/plugins/history`.

```json
{
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>"
}
```

`entries` lists the newest records first. `limit` is the per-source history limit. `lost` counts diagnostic records that could not be saved since startup. Delivery is recorded separately from successful execution.

Only after the user confirms a reload of an enabled plugin, add `"action": "reload"` and `"confirm": true` to the object above and submit it to `POST /api/plugins/manage`. Read the plugin list again. Reloading keeps plugin data and discards pending results.

## Beta RC adapters

As the deployer, read `GET /api/connections`. Use the top-level `life` and the platform’s own `version` from `items`. Both examples test the connection and account using the actual service. [Check the endpoint and account first](/en/platforms/#beta-rc-connect-an-account).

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

## Settings for one chat

On Beta RC, `GET /api/rooms/<Room ID>/options` returns `version`, `source_version`, `options` and the effective values in `effective`. Copy the current options, change only authorized values and POST to the same path. This is a group example.

```json
{
  "life": "<Life ID>",
  "version": 0,
  "source_version": 0,
  "options": {
    "alias": "<Your Chat Title>",
    "pinned": true,
    "prompt": "<Your Chat Instructions>",
    "history_limit": 6,
    "mode": "addressed",
    "interval_seconds": null,
    "burst_wait_ms": 1500,
    "group_daily_limit": null,
    "quiet_mode": "inherit",
    "quiet": null,
    "pause_learning": true
  }
}
```

Only groups accept `addressed` and a daily group limit. For a direct chat, choose `open`, `silent` or inheritance and use `null` for `group_daily_limit`. `alias` and `pinned` affect local display only. `prompt` is sent to the model. `history_limit` inherits with `null`, omits recent context with 0 and accepts up to 12 lines. `addressed` permits replies to mentions or quotes. `quiet_mode` accepts `inherit`, `off` or `custom`. `pause_learning` pauses new learning entries. Read back `effective` after saving. On `409`, refresh both versions.

For **View steps**, URL-encode the original question’s full event ID and read `GET /api/rooms/<Room ID>/turn-trace?event=<Encoded Event ID>`. Inspect only authorized data. Leave unavailable provider explanations empty.

## Channels and access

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

## Pacing and proactive messages

**Beta RC.** GET each resource before POSTing to the same path. On `/api/rooms/<Room ID>/participation`, `configure` changes pacing for every chat. Here the bot replies only when addressed, waits 1.5 seconds and keeps groups quiet from 22:00 to 08:00 at UTC+8.

```json
{
  "action": "configure",
  "life": "<Life ID>",
  "version": 0,
  "policy": {
    "group_mode": "addressed",
    "group_interval_seconds": 0,
    "direct_interval_seconds": 0,
    "group_daily_limit": 0,
    "burst_wait_ms": 1500,
    "quiet": {
      "start_minute": 1320,
      "end_minute": 480,
      "offset_minutes": 480,
      "groups_only": true,
      "allow_mentions": false
    }
  }
}
```

`group_mode` accepts `open`, `addressed` and `silent`. Intervals use seconds. `group_daily_limit` caps daily unprompted replies. `burst_wait_ms` uses milliseconds. In `quiet`, start and end count minutes since midnight, `offset_minutes` fixes the UTC offset, `groups_only` limits scope and `allow_mentions` permits exceptions. Set `quiet` to `null` to turn it off.

For a temporary pause, send `action: "pause"`, `life`, `version` and `minutes` without `policy`. Use `status.pause_version` here. Choose 15, 60, 240 or 1440 minutes, or 0 to resume early.

Use `/api/rooms/<Room ID>/initiative` for follow-ups. This example enables commitments with both additional delays off, a 300-second window and three daily planning attempts. Changing the shared policy clears pending commitments.

```json
{
  "action": "configure",
  "life": "<Life ID>",
  "version": 0,
  "policy": {
    "commitments": true,
    "offset_minutes": 480,
    "follow_up_seconds": 0,
    "opening_seconds": 0,
    "window_seconds": 300,
    "daily_limit": 3
  }
}
```

Authorizing a destination is separate. After the user confirms the chat, use that endpoint’s latest version and submit `action: "authorize"`, `life`, `version` and `enabled` without `policy`. Setting `enabled` to `false` revokes the grant and clears that chat’s pending items.
