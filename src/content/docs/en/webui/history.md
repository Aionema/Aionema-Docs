---
title: Reply and call logs
description: Review model and tool calls, memory recall, decisions and delivery receipts.
---

Beta RC provides two views. The reply log shows the outcome. View steps under a specific message to inspect the calls behind it.

## Reply log and delivery status

Open **Reply log** for the last 50 decisions and receipts. Silence is a choice. A blocked reply shows the reason. An unconfirmed delivery may already have arrived. Check topic clues beside the message or quote the original next time.

## Model and tool calls

In Beta RC, click **View steps** under the message. Check the model, tools, decision and delivery status. **Delivered** indicates an acknowledged receipt. Expand a **Model call** to see any text or summary the provider explicitly returned. “The provider supplied no public reasoning text” means this call did not include an explanation. With OpenAI Responses or Gemini you can [request summaries for future messages](/en/models/parameters/#reasoning-summaries).

The console retains up to 256 recent turns, with 4,096 bytes per model explanation. A truncation label marks shortened text. Older messages can outlast their details. Life archives exclude these records. [Look up a turn](/en/json/chats/#settings-for-one-chat).

## Memory recall and citations

Under **View steps → Memory recall**, check what was found and what reached the model.

| Label | Meaning |
| --- | --- |
| Automatic recall | Looks for relevant memories using the question or surrounding context |
| Tool query | The model requested an extra lookup, for example to check a person, promise, date or source |
| Injected | The record was included in the input sent to the model |
| Explicitly cited | The model identified this record in its response |

Two injected records and one explicit citation mean the model received both and named one. The record leaves the influence of the second item unknown. A search can return nothing if evidence is missing, the person is unclear or you asked to skip the topic. [Check the original memory](/en/memory/#search-and-version-history).

[Usage](/en/webui/access/) · [Delivery troubleshooting](/en/faq/chat/)
