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
  "first_frame": false,
  "vision_output_tokens": 1536,
  "daily_limit": 100,
  "confirm": true
}
```

`semantic` enables text search by meaning, `image_semantic` enables visual similarity, `allow_direct` includes private chats and `daily_limit` caps daily calls. Set `confirm: true` only after reviewing the services, scope and clearing effects with the user.

`first_frame` allows the first frame of an animation. `vision_output_tokens` limits [Vision output](/en/memory/images/) to 1–131,072 tokens per request. Omit it to preserve the override. Use `null` to restore inheritance and check `inherited_vision_output_tokens`. For a limit-only edit, keep all current access switches and `daily_limit` unchanged and use `confirm: false`. Get a fresh version and token before each change.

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

Choose `disabled` (base ranking), `rules`, `observe` (preview 4M) or `apply` (use 4M selections). For the two 4M modes, review the verified package and send its current `package_token`. Omit `download` or send `false` for installed files. For installation, use the [console download and verification steps](/en/ethos/). Check `effective`, `availability` and `stale` after saving. Required evidence and source permissions keep priority.

## Local inference device

Use `GET /api/local-compute` for the active preference, version and supported backends. If the owner chooses GPU acceleration, POST to the same endpoint. This example uses automatic selection.

```json
{
  "life": "<Life ID>",
  "version": 0,
  "enabled": true,
  "backend": "auto"
}
```

Use `auto` or a supported `cuda`, `rocm`, `opencl` or `mps` backend. Set `enabled: false` to use CPU. Check the last inference and fallback reason separately from the saved preference.

## Reflection and identity

Read `GET /api/personality/identity` for `life`, `token`, eligibility and current sources. The following POST to the same endpoint freezes future updates and keeps earlier changes.

```json
{
  "life": "<Life ID>",
  "token": "<Current Identity Settings Token>",
  "change": {
    "action": "mode",
    "controlled": false
  }
}
```

To enable reflection after approval, use `controlled: true`. Each source needs separate consent. Re-read the token and use `action: "source"` and `enabled: true` inside `change`. Copy the full `scope` object from the selected source into `change.scope`. To revoke, use `enabled: false`. Check the history and result after each change.
