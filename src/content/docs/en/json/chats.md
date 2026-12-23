---
title: Chats and replies JSON
description: Review per-chat options, pacing and proactive message controls.
sidebar:
  label: Chats and replies
---

See [Chat management](/en/webui/chats/). Replace placeholders and versions using the [current settings](/en/json/).

## Settings for one chat

`GET /api/rooms/<Room ID>/options` returns `version`, `source_version`, `options` and the effective values in `effective`. Copy the current options, change only authorized values and POST to the same path. This is a group example.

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
    "pause_learning": true,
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

Only groups accept `addressed`, `required`, `required_only` and a daily group limit. For a direct chat, choose `open`, `silent` or inheritance and use `null` for `group_daily_limit`. `alias` and `pinned` affect local display only. `prompt` is sent to the model. `history_limit` inherits with `null`, omits recent context with 0 and accepts up to 128 lines. `addressed` lets Planner decide whether to reply when mentioned. `quiet_mode` accepts `inherit`, `off` or `custom`. `pause_learning` pauses new learning entries. Read back `effective` after saving. On `409`, refresh both versions.

For **View steps**, URL-encode the original question’s full event ID and read `GET /api/rooms/<Room ID>/turn-trace?event=<Encoded Event ID>`. Inspect only authorized data. Leave unavailable provider explanations empty.

For groups, `options.group_planning` overrides the [shared defaults](/en/json/memory/). Use `null` per field to inherit. Setting just the minimum or maximum fixes the value at that end of the range. `wait_ms` is the collection window. `burst_wait_ms` delays sending. Omit the group block in a direct chat.

**Process new messages** uses the [source permission endpoint](/en/json/platforms/), independently of `options`. Read back the source version after changing it. The next save requires that fresh `source_version`.

## Pacing and proactive messages

GET each resource before POSTing to the same path. On `/api/rooms/<Room ID>/participation`, `configure` changes pacing for every chat. Here the bot considers replies only when addressed, waits 1.5 seconds and keeps groups quiet from 22:00 to 08:00 at UTC+8.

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

`group_mode` accepts `open` (join at discretion), `addressed` (decide when mentioned), `required` (always reply to mentions, otherwise decide), `required_only` (always reply to mentions only) and `silent` (observe only). Intervals use seconds. `group_daily_limit` caps daily unprompted replies. `burst_wait_ms` uses milliseconds. In `quiet`, start and end count minutes since midnight, `offset_minutes` fixes the UTC offset, `groups_only` limits scope and `allow_mentions` permits exceptions. Set `quiet` to `null` to turn it off.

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
