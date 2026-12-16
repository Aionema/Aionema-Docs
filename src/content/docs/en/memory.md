---
title: Long-term memory
description: Find records by person, fact and time. Check versions, evidence and links between records.
---

On Beta RC, select a chat and open **Learning → Long-term memory**. Search the selected chat, compare versions and inspect sources. On alpha.24 use the learning records and reply sources described below.

## Search and version history

Suppose a friend moved a meetup from the south gate to the north gate. In **Beta RC**, you can check which message changed the plan.

1. Enter “north gate” in **Search people, events or memory text**. The search runs locally without calling a model.
2. Open a result and expand **Evidence**. Choose **Go to original message** if available. Compare when the plan took effect with when the bot learned about it.
3. Check **Include past versions** and search again. Open **Version history** for corrections. If both claims still conflict, review their sources under **Disputes**.
4. Choose **Explore graph** to follow a person, place or event. Go back one level to return to the previous record. Check account IDs and original messages for people with matching names.

## Views and knowledge graph

| Records | Views |
| --- | --- |
| Who said what and which claims have evidence | People, Facts, Disputes |
| Events you shared and their order | Shared experiences, Episodes, Timeline |
| A promise or change of date | Goals & commitments |
| A picture or familiar phrase | Media, Expressions |
| The bot’s experiences and reviews | Life history |
| Connections between people, events and pictures | Knowledge graph |

If a record is missing, check the chat and topic. Imported messages may need [receipt verification](/en/backup/maibot/). Pictures require current visual permissions. The deployer can rebuild the local index for this chat. For searches using different wording, try [semantic text memory](/en/config/memory/#semantic-text-memory).

## Reply sources and learning records

1. Select the original group or direct chat. Under the reply, open **View reply sources** and follow the original message.
2. Open **Learning**. Filter by **Expressions**, **Slang**, **Stickers**, **People** or **Memory**. Choose Slang for an inside joke and People for a self-introduction.
3. Check the speaker, source and version. If two people share a display name, use the account ID or quote the original speaker.

[Learning and search settings](/en/config/memory/) · [Memory management](/en/webui/memory/) · [Visual memory](/en/memory/images/)
