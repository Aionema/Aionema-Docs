---
title: Logs and system prompts JSON
description: Set log retention, export filtered calls and update a single system prompt from the current revision.
sidebar:
  label: Logs and prompts
---

Follow the [console request steps](/en/json/). Use the authorized session on your own host. Keep log bodies and private instructions off shared machines.

## Export logs

Read `GET /api/logs`. Use the actual `life` and log settings `version` from this response. The example sends `POST /api/logs/export` to [download](/en/webui/history/#export-logs) summaries of failed Vision calls within retention.

```json
{
  "life": "<Life ID>",
  "version": 0,
  "format": "jsonl",
  "kind": "error",
  "role": "vision",
  "include_bodies": false,
  "ids": null
}
```

- `format` accepts `text` or `jsonl`. `kind` accepts `all`, `error`, `info` or `developer` for all calls, failures, successes or entries with bodies.
- `role` accepts `all`, `planner`, `replyer`, `learner`, `group_review`, `vision`, `embedding`, `tool`, `token_count` or `other`.
- `ids: null` selects all matches within retention. To export the visible list, supply its record IDs, up to 100. The response is a file. `204` means no matching calls.
- Leave `include_bodies` false unless the owner explicitly requests accessible bodies, the active level is `developer` and `can_read_bodies` allows access.

To change retention, check `can_change` and send `life`, `version`, `level` (`off`, `error`, `info` or `developer`), `max_mib` (1–1024) and `days` (1–365) to `POST /api/logs`. Reducing retention or changing the level can remove stored records immediately. Review [the effects](/en/webui/history/#log-settings-and-retention) before saving.

## System prompts

Open [System prompts](/en/webui/settings/#system-prompts) in an authorized live research session. Read `GET /api/rooms/<Room ID>/research/prompts` with `X-Aionema-Branch` from the active maintenance session. Keep this value private. The room identifies your session. Saving affects all chats with this Life.

To edit only the Vision question, copy `life` and `version`. Put the current `templates.planner` and `templates.replyer` strings in the top-level fields unchanged. Replace the question with your own instructions. POST to the same URL with the same session and header.

```json
{
  "life": "<Life ID>",
  "version": 0,
  "planner": "<Current Planner Instructions>",
  "replyer": "<Current Replyer Instructions>",
  "templates": {
    "vision_query": "<Your Vision Question>"
  }
}
```

Include only changed additional prompts under `templates`. To reset one, copy its corresponding `defaults` value. Keep required placeholders intact. Re-read the result after saving. On `409`, retrieve the latest settings and compare before retrying. An isolated experiment cannot write these settings.
