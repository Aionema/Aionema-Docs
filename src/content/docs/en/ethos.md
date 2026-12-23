---
title: Personality and Ethos5M
description: Configure persistent personality, check state changes and memory ranking, and move between machines.
---

<a id="live-personality"></a>

One bot carries its state between conversations. Encouragement in one chat can influence its mood in another. Access to specific messages and pictures still depends on their original permissions.

## Personality state and the chat model

You can start with the defaults. Enable Ethos5M if you want a local model that updates personality state as new experiences arrive. The [chat model](/en/models/) still interprets messages, decides when to speak and writes replies. It will also receive a summary of the bot’s state.

## Activation and status

1. Assign the Planner under **Models → Tasks** and open **Personality & memory**. Open **Persistent personality → Enable Ethos5M**.
2. Check the bot name, model, sharing scope, download sources and sizes. Allow about 491 MiB for the first download and additional space for unpacking. The files live in the data directory. Confirm and select **Authorize and enable**.
3. The download continues if you close the progress view. If you switch models, sign out or pause the bot, review the permission again.
4. Send a new message in an authorized chat. Check the observation count under **Persistent personality**. Expand the state readings and refresh. Refreshing alone sends no messages.

Consecutive observations can come from different groups. Use the readings to see what changed. The next reply remains a decision for the chat model.

[See the personality JSON](/en/json/visual/#visual-memory-and-personality).

## Personality and memory ranking

As deployer, open **Models → Personality & memory → Personality in memory ranking**. For a first look at MemoryRanker4M, select **4M · Observe**. Inspect the proposed selection under [View steps](/en/webui/history/).

| Mode | Effect on replies |
| --- | --- |
| Off · Base ranking | Default order by relevance and evidence. Keeps the current personality settings. |
| Rule adjustment | Uses Ethos5M observations to adjust the order of eligible memories. |
| 4M · Observe | Shows the local model’s proposed picks. Replies keep the base ranking. |
| 4M · Apply | Uses 4M to choose among authorized candidates. Required evidence takes priority. If unavailable, it falls back to base ranking. |

Confirm the scope and click **Save ranking settings**. If assets are missing, check the source and size before selecting **Download and enable**. For a local `4M.zip` (up to 64 MiB), verify its SHA-256 against the publisher’s value before installing. Installation resets ranking to the base mode. Select and confirm a mode again, then check **Current**.

With structured personality, 4M can select memories without personality signals. Rule adjustment requires Ethos5M and matching observations. Changing ranking does not grant access to more sources. [Ranking JSON](/en/json/visual/#personality-in-memory-ranking)

## Local inference device

CPU is the default. Under **Models → Personality & memory → Local inference device**, select **Use GPU** and choose Automatic or a supported backend (CUDA, ROCm, OpenCL or Apple Metal/MPS). Click **Save and check**. After a local E5 or memory ranking request, check the actual device and any fallback reason. A successful device check alone does not confirm GPU use.

Local E5 and memory ranking can use a GPU. Personality replay stays on CPU. External models run at their provider. For startup defaults, `AIONEMA_GPU` accepts `auto`, `cuda`, `rocm`, `opencl` or `mps`. Once saved in the console, the local preference takes precedence.

## Reflection and identity

Ordinary chat leaves identity unchanged. Identity updates start frozen. To opt in, the deployer needs an external Planner, Ethos5M and background maintenance. Under **Personality & memory → Reflection and identity**, select **Enable reflection**. Authorize each source separately. Future experiences from that source can affect the whole Life.

An update needs at least three independent experiences spanning 24 hours. Follow-up feedback, conflicting evidence and usage limits also affect the decision. Check the history for a skipped update. **Freeze updates** keeps existing changes. Revoking source access removes its influence.

With Ethos5M support and no override, an enrolled Life gets an hourly check. An explicit `AIONEMA_REFLECTION_INTERVAL_SECONDS=0` suspends background maintenance. To resume, remove the override or set a positive interval in seconds and restart. [Device and identity JSON](/en/json/visual/)

## Disabling and moving

- **Unassign model** pauses ordinary online conversations and keeps accumulated personality state.
- **Disable Ethos5M** switches back to the default approach. The assigned chat model stays available. Enabling Ethos5M again starts with fresh state.
- To move a bot, include Ethos5M continuity information in the [life archive](/en/backup/). Restore with the same version and check the observation count and model version before enabling it.
