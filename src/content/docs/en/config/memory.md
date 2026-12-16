---
title: Memory settings
description: Control learning, suggestions, text embeddings, historical indexing and local reranking.
---

Use Learning settings for automatic learning. Local keyword search works independently. Configure optional services and permissions for semantic text and image matching.

## Automatic learning and reply suggestions

Open **Learning settings** from Chat or Learning. Check the bot’s name. Beta RC has two independent switches for each of five categories — expressions, slang, stickers, people and memories. Alpha.24 shows the first three categories.

| Switch | When turned off |
| --- | --- |
| Learn automatically | Stops adding new entries of this type. Existing entries remain |
| Suggest for replies | Stops offering catalog entries of this type. Current messages can still explain a term |

To keep old jokes without adding new ones, turn off only **Slang → Learn automatically**. Review the changes and save. These switches are the bot’s defaults. On Beta RC, use **Chat settings → Learning → Pause automatic learning in this chat** and save to stop new entries for one chat, including people and memories. Existing records and reply suggestions stay available. Save after selecting the defaults too. [See the settings in JSON](/en/json/memory/#learning-settings).

## Vision and embeddings

In **Models → Tasks** on Beta RC or **Models → Model tasks** on alpha.24, choose a saved service for each task you need. Click **Test**, review the result, time, model ID and usage, then click **Apply**. Tests use sample text or images and can incur charges.

| Goal | Task | Successful result |
| --- | --- | --- |
| Understand pictures | Vision | Describes the red circle on a blue background |
| Find pictures with different wording | Text embeddings | Returns a vector dimension |
| Find similar pictures | Image embeddings | Image test succeeds and shows the dimension |

For basic image descriptions, start with Vision alone. The deployer chooses what can go to these services in [Visual memory](/en/memory/images/). After changing a service or settings that affect the test, test again, apply and review consent.

## Semantic text memory

To find “Meet at the north gate” by asking “Where did we get together last time?”, try **Semantic text memory** in Beta RC. [Local search](/en/memory/#search-and-version-history) also works with keywords. Text and picture permissions are separate.

1. As the deployer, open **Models → Tasks**. Choose a service for **Text embeddings**, test it, review the result and click **Apply**.
2. Open **Models → Personality & memory → Semantic text memory**. Select the chat and check the recipient’s address and model. Once authorized, the service can receive new messages from this chat and the titles and text of memories derived from them.
3. Set **Daily calls for this chat** to 1–10,000. Queries, indexing and failed requests share the same allowance. Review the consent and click **Enable for this chat**. Repeat separately for any other group you choose.
4. Send a new authorized message and refresh the indexed, queued and daily call counts. Review and authorize again after changing the recipient.

### Indexing earlier memories

Select 1–1,000 recent earlier records and click **Preview earlier records**. Check the chat, recipient, record count, size and estimated calls. If you agree, choose **Approve this batch**. Each click on **Process next batch** sends authorized titles and text for up to eight jobs. The results become available together when the batch finishes.

Use **Pause** to wait. After a failure, check the service and allowance, then choose **Resume and retry unfinished jobs**. Retries count too. **Cancel historical batch** stops this batch. **Revoke and clear** removes this chat’s text vectors and jobs while retaining original memories and today’s usage. It cannot recall requests already sent.

### Local semantic reranking

Under **Models → Personality & memory → Local semantic reranking**, export the current JSON first. To favor records containing more of the words you searched for, try increasing just **Query coverage**. Choose **Review weights** to inspect all five proportions, then **Confirm and enable**.

Use integers from 0 to 100, with at least one positive weight. Aionema normalizes the available weights and skips semantic similarity when vectors are missing. This step runs locally on records the bot can already access. **Disable** returns to base retrieval and keeps your settings. [Reranking file format](/en/json/memory/#local-reranking-file) · [Personality and recall order](/en/ethos/#personality-and-memory-ranking).

[Long-term memory](/en/memory/) · [Visual memory](/en/memory/images/) · [Memory management](/en/webui/memory/)
