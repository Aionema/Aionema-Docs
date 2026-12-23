---
title: Access and usage
description: Review message access, daily limits and usage by account, chat or topic.
---

[Process new messages](/en/webui/chats/) changes the same permission. Choose **Pause auto-replies** for an hour of quiet. To keep new messages local, choose **Receive only**. They have different effects on model usage.

## Chat permissions

Open **Sources & usage** from **Chat** or **Adapters**. Search by account, group or topic. Select the correct source, choose a permission, review the effects and click **Save access**. Use **Open chat** to switch conversations.

| Setting | What happens next |
| --- | --- |
| Send & receive | Learn, call the model and reply when eligible |
| Receive only | Store authorized messages and attachments locally. Pause planning, learning, plugins and replies |
| Disabled | Stop new messages. Administrators can still review history. Withdrawals and pending delivery receipts can still arrive |

Leaving **Send & receive** cancels pending replies and proactive permissions for that source. It clears associated visual indexes and plugin working state. Skipped replies stay skipped. Console chats require **Send & receive** for typing.

## Daily usage and billing

**Sources & usage** shows totals above the selected source. Daily allowances reset at UTC midnight. Known tokens count only the usage returned by the service. Check the provider’s bill for actual charges. [See the JSON](/en/json/chats/#pacing-and-proactive-messages).

Known tokens and delivered replies are separate measures. Model planning, tool calls and memory processing can incur separate charges. Operators pay for the services they enable. [Deployment costs](/en/about/eula/#4-deployment-costs-and-third-party-payments)

[Access JSON](/en/json/platforms/) · [Platforms](/en/platforms/) · [Model troubleshooting](/en/faq/models/)
