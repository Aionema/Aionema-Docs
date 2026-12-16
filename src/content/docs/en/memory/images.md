---
title: Visual memory
description: Authorize vision, search captions or recognized text, match pictures and rebuild older records.
---

## Image recognition and permissions

Visual memory starts off. On Beta RC manage visual permissions under **Models → Personality & memory** and assign vision models under **Tasks**. First, [assign a chat model](/en/models/), test Vision and apply it.

1. As the deployer, open **Models → Visual memory** and choose **Enable visual memory**. Groups are included by default. Direct messages require separate consent.
2. Review the content each service receives, choose a daily limit and confirm. Vision receives the image. Text search can send descriptions, captions and queries. Similar image search can send pictures.
3. Attach a test image you made with “North gate 19:30” on it. Caption it “Saturday meetup”. Ask “What time does the picture say?” If processing is still underway, check the visual memory entry again later.

Use a static PNG, JPEG or WebP up to 2 MiB and 4096 pixels per side. WebP must fit after PNG conversion too. The default allowance is 100 calls per day, adjustable from 1 to 10,000. Vision, each embedding task and later text queries count separately. Failures can count.

## Image search and corrections

- **By words.** Open **Learning → Visual memory** in the same chat. Search locally for “North gate”. This uses existing records.
- **By meaning.** Apply Text embeddings and enable Text semantic search.
- **By picture.** Search for similar images. Identical files match by content. For visual similarity, apply Image embeddings and enable Similar image search.
- **Older pictures.** Under **Models → Visual memory**, open the historical index rebuild. Select one chat and 1–1000 recent pictures. Preview locally, inspect the recipients, counts and allowance, then authorize the rebuild. It can incur extra charges.
- **Wrong text.** On Beta RC choose **Learning → Start research**, locate the picture, check the original, edit its description or text and give a reason. **Save to long-term memory** applies the correction immediately. For a preview use an [isolated experiment](/en/webui/memory/#live-edits-and-isolated-experiments). On alpha.24, start research, save to the branch, simulate and preview the main revision before confirming.

Disabling visual memory, changing the private-chat scope or toggling text semantic search clears the index and keeps the originals. Disabling image similarity alone removes image vectors. To reduce usage while keeping the index, lower the daily cap.

[Model setup](/en/models/) · [Memory management](/en/webui/memory/) · [Images and charges](/en/faq/models/)
