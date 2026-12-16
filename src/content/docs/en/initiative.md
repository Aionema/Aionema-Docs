---
title: Proactive messages
description: Set up reminders, follow-ups, conversation openings and chat permissions.
---

Beta RC can decide whether to speak at an agreed time without waiting for another incoming message. [Assign a Planner](/en/models/) first.

## Follow-ups and openings

Open **Chat → Chat pacing → Proactive messages**. The options start off.

- **Follow up on commitments.** Set your UTC offset in minutes. For example, UTC+8 is `480`. Say “I’ll mail the book tomorrow at 3 pm.” Review the person, task and time under **Commitments in this chat**. A vague date stays unscheduled. Cancel individual items as needed.
- **Follow-up delay.** With `600` seconds, a model that chooses to wait can reconsider once after ten minutes.
- **Opening after inactivity.** Zero disables it. Each delay can be up to seven days. The default daily allowance is three planning attempts across authorized chats, including silence and failures.

## Grant and revoke access

Save the rules, check the destination and authorize proactive messages for this chat. The grant applies to future messages. Revoking clears this chat’s commitments and opportunities. Changing the shared rules clears them across chats.

## Verification and troubleshooting

Set a specific future time in an authorized test chat. Review the speaker, task and time under **Commitments in this chat**. Check **Reply log** after the scheduled time. The model may decide to stay silent.

[Chat pacing](/en/pacing/) · [Reply and call logs](/en/webui/history/) · [Proactive message JSON](/en/json/chats/)
