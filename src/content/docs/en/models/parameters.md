---
title: Model parameters
description: Adjust output limits, sampling and timeouts, including inheritance and reasoning summaries.
---

Start with the defaults. After the first successful reply, change one setting at a time and send a new message to check it.

## Parameter ranges and precedence

On Beta RC, open **Settings** for the relevant role under **Models → Tasks** or edit a specific model in the library. Each field uses the first available value in this order — role override, model parameter, provider default, then task default. A separate Replyer inherits missing task defaults from Planner. Following Planner uses its effective parameters directly. On alpha.24, go to **Models → Planning & replies → Task parameters**. For one model, choose **Parameters** on its row. On alpha.24 each field uses the model override first, then the task value, then the default. Clear a field and save to inherit its value. Tuning alone does not require the key again.

| Parameter | What to try |
| --- | --- |
| Temperature, 0–2 | Lower it for more consistent wording |
| Top P, 0–1 | Limits the range of candidate words. Change one setting at a time |
| Maximum output, 1–131072 | Defaults to 1024 tokens. A very low limit can cut off replies |
| Reasoning effort | Choose a supported level or leave empty |
| Timeout, 1–600 seconds | Defaults to 60. Check connectivity before increasing it |

Saved settings apply to new requests. Preview the combined values using the reference task or model. If the provider rejects a setting, clear the field you changed most recently.

## Reasoning summaries

On Beta RC, you can ask **OpenAI Responses** or **Gemini** for a short explanation during chat. Aionema leaves requests off by default. To request summaries for the Planner alone, follow these steps.

1. Open **Models → Tasks → Planner → Settings**, choose the model and open **Role overrides**.
2. Set **Reasoning summary** to **Request** and save. **Do not request** overrides an inherited request. **Inherit** uses the existing setting and shows its current value when available.
3. Send a new message. Select [View steps](/en/webui/history/#model-and-tool-calls) under it and expand the matching model call. **Reasoning summary from the provider** or **Reasoning text from the provider** appears only if the service supplied it.

Use **Providers** to set a shared default or **Model library** to adjust one model. A separate **Replyer** can have its own setting. A Replyer that follows Planner uses the Planner’s setting. [See the JSON field](/en/json/parameters/#reasoning-summary).

[Model setup](/en/models/) · [Call history](/en/webui/history/) · [Parameter JSON](/en/json/parameters/)
