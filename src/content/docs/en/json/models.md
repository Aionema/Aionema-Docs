---
title: Model services JSON
description: Configure providers, model IDs, the three chat roles and web search.
sidebar:
  label: Model services
---

See [Model setup](/en/models/). Replace placeholders and versions using the [current settings](/en/json/).

## Providers, models and roles

Follow [the console steps](/en/models/#providers-and-model-library). Save the connection and model first, then apply the assignment.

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

3. Read `GET /api/model-tasks/chat`. Use the current role’s `version`, `planner.version` as `planner_version`, the top-level `tuning_version` and the selected profile’s `name` and `generation`. Replace all example zeroes with current values. For a first assignment or direct switch, send this to `POST /api/model-tasks/chat/bind`.

```json
{
  "life": "<Life ID>",
  "role": "planner",
  "version": 0,
  "name": "<Your Model Label>",
  "generation": "<Model Generation>",
  "planner_version": 0,
  "tuning_version": 0
}
```

4. For a separate Replyer, use `role: "replyer"` and `replyer.version`. Keep the current Planner and tuning versions. To follow Planner again, send only `life`, `role: "replyer"`, its current `version` and `probe_id: null`. Read back `planner.valid` or `replyer.valid`.

5. With Planner active, assign Learner directly using `role: "learner"` and `learner.version` with the current Planner and tuning versions. To return learning to Planner, send `life`, `role: "learner"`, its current `version` and `probe_id: null`. Check `learner.mode` and `learner.today` for the active mode and usage.

An optional test sends `life`, `role`, `version`, `name` and `generation` to `POST /api/model-tasks/chat/probe`. This can cost money. Re-read state before applying. [Vision and embedding tasks](/en/json/parameters/) use a separate test result.

## Web search

As deployer, read `GET /api/model-tasks/search` for `life`, `version`, `binding` and today’s `used` count. To [assign search](/en/models/search/), send the following to `POST /api/model-tasks/search/bind`. Supply a key locally on first use or provider change. Omit `key` to keep it for the same provider.

```json
{
  "life": "<Life ID>",
  "version": 0,
  "binding": {
    "provider": "tavily",
    "max_rounds": 3,
    "max_results": 3,
    "daily_limit": 50
  },
  "key": "<Your Search API Key>"
}
```

Use `tavily`, `keenable` or `deepseek`. The limits are searches per turn (1–5), results per search (1–5) and requests per UTC day (1–1000). To test, send current `life` and `version` to `POST /api/model-tasks/search/probe`. This uses one request. To clear the key, send those fields and `binding: null` to the binding endpoint.
