---
title: Model services JSON
description: Review provider settings, model IDs and role assignments for each version.
sidebar:
  label: Model services
---

See [Model setup](/en/models/). Replace placeholders and versions using the [current settings](/en/json/).

## Providers, models and roles

Follow [the console steps](/en/models/#beta-rc-providers-and-model-library). Save the connection and model first, then test and apply the assignment.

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

## Service profiles and first assignment on alpha.24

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
