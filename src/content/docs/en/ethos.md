---
title: Personality and Ethos5M
description: Configure persistent personality, check state changes and memory ranking, and move between machines.
---

<a id="live-personality"></a>

One bot carries its state between conversations. Encouragement in one chat can influence its mood in another. Access to specific messages and pictures still depends on their original permissions.

## Personality state and the chat model

You can start with the defaults. Enable Ethos5M if you want a local model that updates personality state as new experiences arrive. The [chat model](/en/models/) still interprets messages, decides when to speak and writes replies. It will also receive a summary of the bot’s state.

## Activation and status

1. On Beta RC, assign the Planner under **Models → Tasks** and open **Personality & memory**. On alpha.24 choose a service under **Models → Planning & replies**. Open **Persistent personality → Enable Ethos5M**.
2. Check the bot name, model, sharing scope, download sources and sizes. Allow about 491 MiB for the first download and additional space for unpacking. The files live in the data directory. Confirm and select **Authorize and enable**.
3. The download continues if you close the progress view. If you switch models, sign out or pause the bot, review the permission again.
4. Send a new message in an authorized chat. Check the observation count under **Persistent personality**. Expand the state readings and refresh. Refreshing alone sends no messages.

Consecutive observations can come from different groups. Use the readings to see what changed. The next reply remains a decision for the chat model.

[See the personality JSON](/en/json/visual/#visual-memory-and-personality).

## Personality and memory ranking

Beta RC ranks by relevance and evidence by default. As the deployer, open **Models → Personality & memory → Personality in memory ranking**.

| Local ranking mode | Effect on replies |
| --- | --- |
| Off · Base ranking | The default. Keeps persistent personality settings intact |
| Rule adjustment | Gently reorders eligible memories based on changes in affect, importance and accessibility. Identity, corrections, dates and commitments keep priority |
| Observe only | Computes scores locally for inspection. Replies keep the base ranking |

Select a mode and click **Save ranking settings**. Check **Current** for the effective mode. Rule adjustment needs an assigned Planner, Ethos5M and matching observations cached on this device. If a permission or model version changed, reload before choosing again.

**Observe only** also requires separately trained and verified ranking weights and a matching feature manifest. Those trained weights are still pending for this candidate. With Ethos5M and E5 installed, use base ranking or rule adjustment in the meantime. [See the mode JSON](/en/json/visual/#personality-in-memory-ranking).

## Disabling and moving

- **Unassign model** pauses ordinary online conversations and keeps accumulated personality state.
- **Disable Ethos5M** switches back to the default approach. The assigned chat model stays available. Enabling Ethos5M again starts with fresh state.
- To move a bot, include Ethos5M continuity information in the [life archive](/en/backup/). Restore with the same version and check the observation count and model version before enabling it.
