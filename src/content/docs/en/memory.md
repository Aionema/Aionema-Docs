---
title: Learning, memory and pictures
description: Trace a reply, choose what to learn next, look up an old picture and correct a description.
---

## Find something you discussed earlier

Suppose a friend moved a meetup from the south gate to the north gate. In **Beta RC**, you can check which message changed the plan.

1. Select the original group or direct chat. Open **Learning → Long-term memory** (`#/library/memory`). Search for “north gate”. This searches authorized records in that chat locally, without calling a model.
2. Open a result and expand **Evidence**. Choose **Go to original message** if available. Compare when the plan took effect with when the bot learned about it.
3. Check **Include past versions** and search again. Open **Version history** for corrections. If both claims still conflict, review their sources under **Disputes**.
4. Choose **Explore graph** to follow a person, place or event. Go back one level to return to the previous record. Check account IDs and original messages for people with matching names.

| What you want to find | Views |
| --- | --- |
| Who said what and which claims have evidence | People, Facts, Disputes |
| Events you shared and their order | Shared experiences, Episodes, Timeline |
| A promise or change of date | Goals & commitments |
| A picture or familiar phrase | Media, Expressions |
| The bot’s experiences and reviews | Life history |
| Connections between people, events and pictures | Knowledge graph |

If a record is missing, check the chat and topic. Imported messages may need [receipt verification](/en/backup/). Pictures require current visual permissions. The deployer can rebuild the local index for this chat. For searches using different wording, try [semantic text memory](/en/models/#find-text-by-meaning).

## Choose where edits go

**On Beta RC, Start research lets you edit real long-term memory directly.** Choose **Isolated experiment** to try an edit privately. Ordinary conversations continue during live maintenance.

- **Correct a live record.** Select the chat, then **Learning → Start research** or **Edit memory** in the conversation. Review the source, version and scope. Edit the entry and give a reason. **Save to long-term memory** applies the change immediately. Verify the new version and **Edit history**, then exit.
- **Test a change first.** Choose **Learning → Isolated experiment**, enter `<Your Experiment Name>` and save to the branch. Review a mainline change separately before applying anything to live memory. On alpha.24, **Start research** opens this branch workflow.

Updates invalidate affected references, image indexes and pending replies that rely on the older record. If the version changed, read the original again before editing.

### Permanently erase a source

For an incorrect meeting place, use the correction steps above. **Erase source permanently removes the original event and related memories, indexes and summaries. This cannot be undone.** Handle previously exported archives and external backups separately.

1. Sign in as the deployer, select the chat and enable live editing. Under **Learning → Long-term memory**, check the record’s evidence and version.
2. The option appears only on eligible current or disputed records that trace back to one source event. Episodes, reviews and delivery results have no such control. For combined records, inspect the individual sources to identify the original event.
3. Expand **Erase source**, check the event ID, type the bot’s current name exactly as displayed and give a reason. Select **Permanently erase** only after verifying the source and impact. Search again to check related records.

## Where did that phrase come from?

1. Select the original group or direct chat. Under the reply, open **View reply sources** and follow the original message.
2. Open **Learning**. Filter by **Expressions**, **Slang**, **Stickers**, **People** or **Memory**. Choose Slang for an inside joke and People for a self-introduction.
3. Check the speaker, source and version. If two people share a display name, use the account ID or quote the original speaker.

## Keep existing records and stop learning new ones

Open **Learning settings** from Chat or Learning. Check the bot’s name. Beta RC has two independent switches for each of five categories — expressions, slang, stickers, people and memories. Alpha.24 shows the first three categories.

| Switch | When turned off |
| --- | --- |
| Learn automatically | Stops adding new entries of this type. Existing entries remain |
| Suggest for replies | Stops offering catalog entries of this type. Current messages can still explain a term |

To keep old jokes without adding new ones, turn off only **Slang → Learn automatically**. Review the changes and save. These switches are the bot’s defaults. On Beta RC, use **Chat settings → Learning → Pause automatic learning in this chat** and save to stop new entries for one chat, including people and memories. Existing records and reply suggestions stay available. Save after selecting the defaults too. [See the settings in JSON](/en/json/#learning-settings).

## Correct a message or keep it in its original chat

On QQ or Telegram, quote your own message and send the literal prefix `更正：` followed by the correction. Look for the new version in the same chat. To limit one of your statements to its original chat, use `/knowledge item` to get the ID, then `/knowledge hold <Your Item ID>`.

Administrators can review sharing in **Learning → Knowledge & relationships**. With individual consent required, the speaker chooses the record, destination and purpose. Get the destination code with `/knowledge room` there. In the original chat, use `/knowledge allow <Your Item ID> <Target Room Code> explain` to allow a definition for 24 hours. Replace `explain` with `answer` for answering questions.

## Let the bot read a picture

Visual memory starts off. On Beta RC manage visual permissions under **Models → Personality & memory** and assign vision models under **Tasks**. First, [assign a chat model](/en/models/), test Vision and apply it.

1. As the deployer, open **Models → Visual memory** and choose **Enable visual memory**. Groups are included by default. Direct messages require separate consent.
2. Review the content each service receives, choose a daily limit and confirm. Vision receives the image. Text search can send descriptions, captions and queries. Similar image search can send pictures.
3. Attach a test image you made with “North gate 19:30” on it. Caption it “Saturday meetup”. Ask “What time does the picture say?” If processing is still underway, check the visual memory entry again later.

Use a static PNG, JPEG or WebP up to 2 MiB and 4096 pixels per side. WebP must fit after PNG conversion too. The default allowance is 100 calls per day, adjustable from 1 to 10,000. Vision, each embedding task and later text queries count separately. Failures can count.

## Search and correct pictures

- **By words.** Open **Learning → Visual memory** in the same chat. Search locally for “North gate”. This uses existing records.
- **By meaning.** Apply Text embeddings and enable Text semantic search.
- **By picture.** Search for similar images. Identical files match by content. For visual similarity, apply Image embeddings and enable Similar image search.
- **Older pictures.** Under **Models → Visual memory**, open the historical index rebuild. Select one chat and 1–1000 recent pictures. Preview locally, inspect the recipients, counts and allowance, then authorize the rebuild. It can incur extra charges.
- **Wrong text.** On Beta RC choose **Learning → Start research**, locate the picture, check the original, edit its description or text and give a reason. **Save to long-term memory** applies the correction immediately. For a preview use an [isolated experiment](#choose-where-edits-go). On alpha.24, start research, save to the branch, simulate and preview the main revision before confirming.

Disabling visual memory, changing the private-chat scope or toggling text semantic search clears the index and keeps the originals. Disabling image similarity alone removes image vectors. To reduce usage while keeping the index, lower the daily cap.
