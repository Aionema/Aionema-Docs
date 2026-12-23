---
title: Visual memory
description: Authorize vision, search captions or recognized text, match pictures and rebuild older records.
---

## Image recognition and permissions

Visual memory starts off. [Assign Planner](/en/models/), then open **Models → Tasks → Image understanding → Settings**, choose an image model, test it and apply it.

1. As the deployer, open **Models → Personality & memory → Visual memory** and choose **Enable visual memory**. Groups are included by default. Direct messages require separate consent.
2. Review the content each service receives, choose a daily limit and confirm. Vision receives the image. Text search can send descriptions, captions and queries. Similar image search can send pictures.
3. Attach a test image you made with “North gate 19:30” on it. Caption it “Saturday meetup”. Ask “What time does the picture say?” With Vision enabled, Planner waits for the current image result before deciding how to respond.

Use a static PNG, JPEG or WebP up to 2 MiB and 4096 pixels per side. WebP must fit after PNG conversion too. The default allowance is 100 calls per day, adjustable from 1 to 10,000. Vision, each embedding task and later text queries count separately. Failures can count.

## Vision output limit

1. Open **Models → Tasks → Image understanding → Output token limit**. The field under **Personality & memory → Visual memory** controls the same value.
2. Enter 1–131,072 tokens or leave it blank to inherit the model setting. The fallback is 1,024. Choose **Save output limit**. New tests, recognition and historical indexing use this value. Existing descriptions, vectors, permissions and daily quotas stay unchanged.
3. The description, recognized text, labels and uncertain details share the response budget. If the result ends mid-JSON, Aionema skips the incomplete entry. Increase the limit and test with a new image. A valid description is kept in full. [Vision settings JSON](/en/json/visual/)

## Pictures and stickers

Click a picture or sticker in the chat or quoted thread to read its saved description, recognized text, labels and any uncertainty. Viewing the saved result makes no new model call. Standard QQ faces show the platform description when available.

Under **Learning → Stickers**, open an entry to review **Mood or name** and **Meaning and when to use it**. In [live research mode](/en/webui/memory/), edit the entry and save the correction. Suggestions stay in that chat. The first frame of an animation and images in direct chats require separate visual permission. With **Analyze first frame** enabled, new GIFs and animations stay on the host. Only the first frame as a PNG goes to authorized Vision and image embedding services.

## Image search and corrections

- **By words.** Open **Learning → Visual memory** in the same chat. Search locally for “North gate”. This uses existing records.
- **By meaning.** Apply Text embeddings and enable Text semantic search.
- **By picture.** Search for similar images. Identical files match by content. For visual similarity, apply Image embeddings and enable Similar image search.
- **Older pictures.** Under **Models → Personality & memory → Visual memory**, open the historical index rebuild. Select one chat and 1–1000 recent pictures. Preview locally, inspect the recipients, counts and allowance, then authorize the rebuild. It can incur extra charges.
- **Wrong text.** Choose **Learning → Start research**, locate the picture, check the original, edit its description or text and give a reason. **Save to long-term memory** applies the correction immediately. For a preview use an [isolated experiment](/en/webui/memory/#live-edits-and-isolated-experiments).

Switching Planner or invalidating an authorized Vision or text embedding service ends the related grant and clears the index. Before disabling visual memory or changing its scope, review the affected indexes, stickers and revisions. Original pictures stay in the chat. Disabling image similarity alone removes image vectors. To reduce usage while keeping the index, lower the daily cap.

[Model setup](/en/models/) · [Memory management](/en/webui/memory/) · [Images and charges](/en/faq/models/)
