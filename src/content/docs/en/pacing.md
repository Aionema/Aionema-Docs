---
title: Chat pacing
description: Configure reply intervals, message bursts, quiet hours and temporary pauses.
---

Beta RC supports shared pacing rules and per-chat overrides. Use **Pause auto-replies** to mute a chat temporarily.

## Reply intervals and quiet hours

1. In **Chat → Chat pacing**, choose **Reply when addressed**. For occasional unprompted replies, enable them and set a minimum interval and daily limit. Topics in a group share this allowance. Zero removes the interval or cap.
2. Set a separate interval for direct chats. For bursts of short messages, try a wait of `1500` milliseconds. The range is 0–3000, with 0 off. A quick follow-up from the same person can retire an unsent draft. Each message still gets a separate decision.
3. Enable **Quiet hours**, choose a start and end, and select your fixed UTC offset. For example, 22:00 to 08:00 crosses midnight. Update the offset yourself for daylight saving time. Choose whether it applies only to groups and whether mentions can get through.
4. Save and review the current status and next eligible time. **These are the bot’s pacing defaults.** Beta RC uses individual chat overrides where set. For this chat alone, choose 15 minutes, 1 hour, 4 hours or 24 hours and click **Pause auto-replies**. You can resume early.

Quiet hours, pauses and rate limits can still allow model calls and separately authorized commands. Use source permissions to stop new messages going to the model.

## Per-chat reply rules

In Beta RC, open **Chat settings → Replies** beside the chat. For a busy group, choose **Only when addressed or quoted**, leave the other fields inherited and **Save changes**. Quiet hours can inherit the default, stay off or follow custom times. The wait accepts 0–3000 ms, the reply interval 0–3600 seconds and the daily unprompted group limit 0–10,000. Zero removes the corresponding limit.

Chat settings leave source permissions unchanged. Disabling the source clears its local options. Set them again after moving with a life archive. [Titles, instructions and learning](/en/webui/chats/#chat-specific-settings).

## Check the result

Check the selected chat’s status. Compare the reply log for an ordinary message and a mention. A pause can still allow model calls. To keep new messages local, select **Receive only**.

[Proactive messages](/en/initiative/) · [Access and usage](/en/webui/access/) · [Reply and call logs](/en/webui/history/)
