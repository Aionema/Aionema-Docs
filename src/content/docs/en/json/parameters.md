---
title: Parameters and tests JSON
description: Check role overrides, tests, tuning and reasoning summary fields.
sidebar:
  label: Parameters and tests
---

See [Model parameters](/en/models/parameters/). Replace placeholders and versions using the [current settings](/en/json/).

## Task parameters and tests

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

## Reasoning summary

On Beta RC, the [Reasoning summary setting](/en/models/parameters/#reasoning-summaries) maps to `reasoning_summary` for OpenAI Responses and Gemini chat. Use `true` to request a summary, `false` to explicitly skip the request, or omit the field to inherit. With no setting at any level, requests default to off.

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
