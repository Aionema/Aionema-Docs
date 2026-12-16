---
title: Access and chat pacing
description: Choose which messages reach a model, set quiet hours, schedule follow-ups and check why a reply did not appear.
---

This page covers the **Beta RC**. Choose **Pause auto-replies** for an hour of quiet. To keep new messages local, choose **Receive only**. They have different effects on model usage.

## Adjust a single chat

In Beta RC, open **Chat settings → Replies** beside the chat. For a busy group, choose **Only when addressed or quoted**, leave the other fields inherited and **Save changes**. Quiet hours can inherit the default, stay off or follow custom times. The wait accepts 0–3000 ms, the reply interval 0–3600 seconds and the daily unprompted group limit 0–10,000. Zero removes the corresponding limit.

Chat settings leave source permissions unchanged. Disabling the source clears its local options. Set them again after moving with a life archive. [Titles, instructions and learning](/en/chat/#beta-rc-chat-settings).

## Change one chat’s access

Open **Sources & usage** from **Chat** or **Adapters**. Search by account, group or topic. Select the correct source, choose a permission, review the effects and click **Save access**. Use **Open chat** to switch conversations.

| Setting | What happens next |
| --- | --- |
| Send & receive | Learn, call the model and reply when eligible |
| Receive only | Receive and learn locally. Skip external planning, visual services, plugins and replies for new messages |
| Disabled | Stop new messages. Administrators can still review history. Withdrawals and pending delivery receipts can still arrive |

Leaving **Send & receive** cancels pending replies and proactive permissions for that source. It clears associated visual indexes and plugin working state. Skipped replies stay skipped. Console chats require **Send & receive** for typing.

## A quieter group and a quiet night

1. In **Chat → Chat pacing**, choose **Reply when addressed**. For occasional unprompted replies, enable them and set a minimum interval and daily limit. Topics in a group share this allowance. Zero removes the interval or cap.
2. Set a separate interval for direct chats. For bursts of short messages, try a wait of `1500` milliseconds. The range is 0–3000, with 0 off. A quick follow-up from the same person can retire an unsent draft. Each message still gets a separate decision.
3. Enable **Quiet hours**, choose a start and end, and select your fixed UTC offset. For example, 22:00 to 08:00 crosses midnight. Update the offset yourself for daylight saving time. Choose whether it applies only to groups and whether mentions can get through.
4. Save and review the current status and next eligible time. **These are the bot’s pacing defaults.** Beta RC uses individual chat overrides where set. For this chat alone, choose 15 minutes, 1 hour, 4 hours or 24 hours and click **Pause auto-replies**. You can resume early.

Quiet hours, pauses and rate limits can still allow model calls and separately authorized commands. Use source permissions to stop new messages going to the model.

## Follow up later

Open **Chat → Chat pacing → Proactive messages**. The options start off.

- **Follow up on commitments.** Set your UTC offset in minutes. For example, UTC+8 is `480`. Say “I’ll mail the book tomorrow at 3 pm.” Review the person, task and time under **Commitments in this chat**. A vague date stays unscheduled. Cancel individual items as needed.
- **Follow-up delay.** With `600` seconds, a model that chooses to wait can reconsider once after ten minutes.
- **Opening after inactivity.** Zero disables it. Each delay can be up to seven days. The default daily allowance is three planning attempts across authorized chats, including silence and failures.

Save the rules, check the destination and authorize proactive messages for this chat. The grant applies to future messages. Revoking clears this chat’s commitments and opportunities. Changing the shared rules clears them across chats.

## Trace a missing reply

Open **Reply log** for the last 50 decisions and receipts. Silence is a choice. A blocked reply shows the reason. An unconfirmed delivery may already have arrived. Check topic clues beside the message or quote the original next time.

**Sources & usage** shows totals above the selected source. Daily allowances reset at UTC midnight. Known tokens count only the usage returned by the service. Check the provider’s bill for actual charges. [See the JSON](/en/json/#pacing-and-proactive-messages).
