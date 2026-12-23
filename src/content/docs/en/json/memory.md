---
title: Learning and retrieval JSON
description: Learning preferences, earlier records, memory search and local reranking files.
sidebar:
  label: Learning and retrieval
---

See [Memory settings](/en/config/memory/). Replace placeholders and versions using the [current settings](/en/json/).

## Learning settings

Read `GET /api/learning-settings` and save with `POST /api/learning-settings`. The five categories are expressions (`expression`), slang (`jargon`), stickers (`sticker`), people (`person`) and memories (`memory`). `learn` controls automatic learning and `use` controls suggestions. This example turns off slang suggestions. Keep current values for every other field.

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
    },
    "preferences": {
      "history_limit": 12,
      "learning_threshold": 1,
      "half_life_days": 14,
      "recall_limit": 4,
      "cooldown_minutes": 10
    },
    "group_planning": {
      "min_messages": 2,
      "max_messages": 5,
      "min_probability": 60,
      "max_probability": 100,
      "wait_ms": 800,
      "recent_messages": 3,
      "preview_chars": 384
    }
  }
}
```

Copy all of `settings` before editing. `preferences` controls recent context (0–128), independent sources for recall (1–5), half-life in days (1–3650), automatic recalls per turn (0–4) and cooldown in minutes (0–1440). `group_planning` sets [group defaults](/en/pacing/). Counts are messages, probabilities are percentages and `wait_ms` is in milliseconds. Use `preview_chars: 0` for full text. Preserve existing settings when changing just one switch.

## Long-term memory queries

[Search the selected chat](/en/memory/#search-and-version-history) with `GET /api/rooms/<Room ID>/long-term`. Optional parameters include `q` for search text, `kind` for categories such as `timeline`, `social` or `disputed`, and `history=true` for older versions. Explore a record’s graph under `/graph` on that path. URL-encode text and IDs. Browsing and rebuilding the local index keep the query on this device.

## Text embeddings and historical indexing

As deployer, read `GET /api/rooms/<Room ID>/text-memory`. Check `life`, `room`, `active` and the recipient `service`. Take the current settings token from `status.token`. Apply a text embedding model under Tasks first. After the user approves [sending new material from this chat](/en/config/memory/#semantic-text-memory), POST to the same path.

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

## Local reranking file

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
