---
title: Vision and personality JSON
description: Review visual permissions, personality options and ranking parameters.
sidebar:
  label: Vision and personality
---

See [Personality and Ethos5M](/en/ethos/). Replace placeholders and versions using the [current settings](/en/json/).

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

## Personality in memory ranking

Read `GET /api/memory-ranker` as the deployer. Check `can_change`, `availability` and `weights`. Copy `life` and all three versions from that response. After the user chooses [rule adjustment](/en/ethos/#personality-and-memory-ranking) and confirms, POST to the same path.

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
