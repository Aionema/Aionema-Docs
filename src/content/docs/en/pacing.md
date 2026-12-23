---
title: Chat pacing
description: Configure reply intervals, message bursts, quiet hours and temporary pauses.
---

Aionema supports shared pacing rules and per-chat overrides. Use **Pause auto-replies** to mute a chat temporarily.

## Reply intervals and quiet hours

1. In **Chat → Chat pacing**, set the group auto-reply mode. Choose **Decide only when mentioned** to limit ordinary replies to mentions. **Join at discretion** also allows unprompted participation. Set a minimum interval and daily limit for that group. All its topics share the allowance. Zero removes the corresponding limit.
2. Set a separate interval for direct chats. For bursts of short messages, try a wait of `1500` milliseconds. The range is 0–3000, with 0 off. A quick follow-up from the same person can retire an unsent draft.
3. Enable **Quiet hours**, choose a start and end, and select your fixed UTC offset. For example, 22:00 to 08:00 crosses midnight. Update the offset yourself for daylight saving time. Choose whether it applies only to groups and whether mentions can get through.
4. Save and review the current status and next eligible time. **These are the bot’s pacing defaults.** Individual chat overrides take priority. For this chat alone, choose 15 minutes, 1 hour, 4 hours or 24 hours and click **Pause auto-replies**. You can resume early.

Quiet hours, pauses and rate limits can still allow model calls and separately authorized commands. Use source permissions to stop new messages going to the model.

## Mentions and required replies

Platform @mentions and direct replies to the bot count as mentions. Planner checks names and aliases in context. **Always reply to mentions, otherwise decide** allows other participation. **Always reply to mentions only** restricts replies to mentions. **Observe only** suppresses ordinary replies.

With required replies, Planner still checks batches for names or aliases, even with review probability set to zero. Send permissions and pauses remain in effect. A failed model call produces no substitute reply.

## Per-chat reply rules

Open **Chat settings → Replies** beside the chat. For a busy group, choose **Decide only when mentioned**, leave the other fields inherited and **Save changes**. Quiet hours can inherit the default, stay off or follow custom times. The wait accepts 0–3000 ms, the reply interval 0–3600 seconds and the daily unprompted group limit 0–10,000. Zero removes the corresponding limit.

Pacing settings leave source permissions unchanged. Disabling the source clears its local options. Set them again after moving with a life archive. [Titles, instructions and learning](/en/webui/chats/#chat-specific-settings).

## Group review and batching

Open **Learning settings → Group chat pacing** for defaults. For a single group, use **Chat settings → Group review**. Leave a field blank to inherit it. Save and reopen the chat to check the effective values.

| Setting | Initial value | What it does |
| --- | --- | --- |
| Batch target | 2–5 messages | Collect nearby messages together. Choose 1–16 and keep the minimum at or below the maximum. |
| Review probability | 60–100% | Chance of sending ordinary group messages for model review. Equal endpoints give a fixed rate. This does not set the reply rate. |
| Maximum wait | 800 ms | Wait up to 0–5000 ms while collecting a batch. This is separate from the delay before sending a reply. |
| Recent messages for brief review | 3 | Choose 0–128, limited by recent context for this chat. Zero uses only the batch. |
| Preview per message | 384 characters | Choose 64–4096, or 0 for the complete text. |

To reduce calls in a busy group, set both probabilities to 30% and compare usage. A short review can select messages for full planning. Mentions, quotes and eligible QQ events can still trigger planning at 0%. To stop processing, [turn it off for the chat](/en/webui/chats/).

For immediate review, choose **Immediate, one at a time**, then save. It sets the target to 1, probability to 100% and wait to 0. Direct chats skip group batching. [Group settings JSON](/en/json/chats/)

## Check the result

Check the selected chat’s status. Compare the reply log for an ordinary message and a mention. A pause can still allow model calls. To keep new messages local, select **Receive only**.

[Proactive messages](/en/initiative/) · [Access and usage](/en/webui/access/) · [Reply and call logs](/en/webui/history/)
