---
title: Persistent personality and Ethos5M
description: Choose whether to enable Ethos5M, check changes in the console and resume on another machine.
---

<a id="live-personality"></a>

One bot carries its state between conversations. Encouragement in one chat can influence its mood in another. Access to specific messages and pictures still depends on their original permissions.

## Should I turn it on?

You can start with the defaults. Enable Ethos5M if you want a local model that updates personality state as new experiences arrive. The [chat model](/en/models/) still interprets messages, decides when to speak and writes replies. It will also receive a summary of the bot’s state.

## Enable and check

1. Assign a service under **Models → Planning & replies**. Open **Persistent personality → Enable Ethos5M**.
2. Check the bot name, model, sharing scope, download sources and sizes. Allow about 491 MiB for the first download and additional space for unpacking. The files live in the data directory. Confirm and select **Authorize and enable**.
3. The download continues if you close the progress view. If you switch models, sign out or pause the bot, review the permission again.
4. Send a new message in an authorized chat. Check the observation count under **Persistent personality**. Expand the state readings and refresh. Refreshing alone sends no messages.

Consecutive observations can come from different groups. Use the readings to see what changed. The next reply remains a decision for the chat model.

[See the personality JSON](/en/json/#visual-memory-and-personality).

## Pause or move

- **Unassign model** pauses ordinary online conversations and keeps accumulated personality state.
- **Disable Ethos5M** switches back to the default approach. The assigned chat model stays available. Enabling Ethos5M again starts with fresh state.
- To move a bot, include Ethos5M continuity information in the [life archive](/en/backup/). Restore with the same version and check the observation count and model version before enabling it.
