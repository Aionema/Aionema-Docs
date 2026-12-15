---
title: Learning, memory and pictures
description: Trace a reply, choose what to learn next, look up an old picture and correct a description.
---

## Where did that phrase come from?

1. Select the original group or direct chat. Under the reply, open **View reply sources** and follow the original message.
2. Open **Learning**. Filter by **Expressions**, **Slang**, **Stickers**, **People** or **Memory**. Choose Slang for an inside joke and People for a self-introduction.
3. Check the speaker, source and version. If two people share a display name, use the account ID or quote the original speaker.

## Keep existing records and stop learning new ones

Open **Learning settings** from Chat or Learning. Check the bot’s name. Expressions, slang and stickers each have two switches.

| Switch | When turned off |
| --- | --- |
| Learn automatically | Stops adding new entries of this type. Existing entries remain |
| Suggest for replies | Stops offering catalog entries of this type. Current messages can still explain a term |

To keep old jokes without adding new ones, turn off only **Slang → Learn automatically**. Review the changes and save. These six switches apply to all chats. Save after selecting the defaults too. [See all six switches in JSON](/en/json/#learning-settings).

## Correct a message or keep it in its original chat

On QQ or Telegram, quote your own message and send the literal prefix `更正：` followed by the correction. Look for the new version in the same chat. To limit one of your statements to its original chat, use `/knowledge item` to get the ID, then `/knowledge hold <Your Item ID>`.

Administrators can review sharing in **Learning → Knowledge & relationships**. With individual consent required, the speaker chooses the record, destination and purpose. Get the destination code with `/knowledge room` there. In the original chat, use `/knowledge allow <Your Item ID> <Target Room Code> explain` to allow a definition for 24 hours. Replace `explain` with `answer` for answering questions.

## Let the bot read a picture

Visual memory starts off. First, [assign a chat model](/en/models/), test Vision and apply it.

1. As the deployer, open **Models → Visual memory** and choose **Enable visual memory**. Groups are included by default. Direct messages require separate consent.
2. Review the content each service receives, choose a daily limit and confirm. Vision receives the image. Text search can send descriptions, captions and queries. Similar image search can send pictures.
3. Attach a test image you made with “North gate 19:30” on it. Caption it “Saturday meetup”. Ask “What time does the picture say?” If processing is still underway, check the visual memory entry again later.

Use a static PNG, JPEG or WebP up to 2 MiB and 4096 pixels per side. WebP must fit after PNG conversion too. The default allowance is 100 calls per day, adjustable from 1 to 10,000. Vision, each embedding task and later text queries count separately. Failures can count.

## Search and correct pictures

- **By words.** Open **Learning → Visual memory** in the same chat. Search locally for “North gate”. This uses existing records.
- **By meaning.** Apply Text embeddings and enable Text semantic search.
- **By picture.** Search for similar images. Identical files match by content. For visual similarity, apply Image embeddings and enable Similar image search.
- **Older pictures.** Under **Models → Visual memory**, open the historical index rebuild. Select one chat and 1–1000 recent pictures. Preview locally, inspect the recipients, counts and allowance, then authorize the rebuild. It can incur extra charges.
- **Wrong text.** Open Research mode from **Learning** and name this edit. Open the picture under Visual memory, edit its description or recognized text, add a reason and save to the branch. Simulate the change locally. Preview the main revision and confirm the write to apply it to future use. The preview can pause related writes in this chat for up to 60 seconds.

Disabling visual memory, changing the private-chat scope or toggling text semantic search clears the index and keeps the originals. Disabling image similarity alone removes image vectors. To reduce usage while keeping the index, lower the daily cap.
