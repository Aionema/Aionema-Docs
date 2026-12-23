---
title: Reply and call logs
description: Inspect decisions, delivery and recall. Filter and export calls by role.
---

The reply log shows the outcome. View steps under a specific message to inspect the calls behind it.

## Reply log and delivery status

Open **Reply log** for the last 50 decisions and receipts. Silence is a choice. A blocked reply shows the reason. An unconfirmed delivery may already have arrived. Check topic clues beside the message or quote the original next time.

## Model and tool calls

Click **View steps** under the message. Check the model, tools, decision and delivery status. **Delivered** indicates an acknowledged receipt. Expand a **Model call** to see any text or summary the provider explicitly returned. “The provider supplied no public reasoning text” means this call did not include an explanation. With OpenAI Responses or Gemini you can [request summaries for future messages](/en/models/parameters/#reasoning-summaries).

The console retains up to 256 recent turns, with 4,096 bytes per model explanation. A truncation label marks shortened text. Older messages can outlast their details. Life archives exclude these records. [Look up a turn](/en/json/chats/#settings-for-one-chat).

**When a reply is missing**, check the outcome before retrying. Receive-only means the chat stored the message. Silence means the model chose to wait. A format error means the output failed validation. For a search, expand the tool and Planner calls to see each round, sources and the stop signal.

## Memory recall and citations

Under **View steps → Memory recall**, check what was found and what reached the model.

| Label | Meaning |
| --- | --- |
| Automatic recall | Looks for relevant memories using the question or surrounding context |
| Tool query | The model requested an extra lookup, for example to check a person, promise, date or source |
| Injected | The record was included in the input sent to the model |
| Explicitly cited | The model identified this record in its response |

Two injected records and one explicit citation mean the model received both and named one. The record leaves the influence of the second item unknown. A search can return nothing if evidence is missing, the person is unclear or you asked to skip the topic. [Check the original memory](/en/memory/#search-and-version-history).

## Log settings and retention

Open **Logs → Logging & retention**. The deployer sets a level, a size limit of 1–1024 MiB and a retention period of 1–365 days. The oldest entries are removed when either limit is reached. Reducing the limits can remove records immediately.

**Info** records summaries such as time, role, model, duration and outcome. **Developer** can also retain requests and responses. Leaving Developer invalidates stored bodies. **Errors only** removes successful calls. **Off** clears the log and stops new entries.

## Export logs

1. Open **Logs → Recent calls**, choose an entry type and role, then click **Export logs**. For an image failure, for example, select **Errors** and **Vision**.
2. Keep **All matching records** to include earlier calls within retention. Choose **Visible entries only** for just the filtered list on screen, up to 100 calls.
3. Choose plain text (`.log`, UTC) for reading or JSON Lines (`.jsonl`, one call per line) for analysis. Click **Download logs**.

The default export contains summaries. Only the deployer at Developer level can select **Include accessible request and response bodies**. The host checks access again for each record. Files can contain messages, system instructions and tool arguments. Keep downloads private and remove sensitive data before sharing. [Log export JSON](/en/json/console/#export-logs)

[Usage](/en/webui/access/) · [Delivery troubleshooting](/en/faq/chat/)
