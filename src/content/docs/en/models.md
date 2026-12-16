---
title: Add or change a model
description: Fill in the model form, verify a reply and set optional vision, search and timeout preferences.
---

Local rules can remember a simple phrase in the console. For ordinary conversations on QQ or Telegram, choose a chat model to interpret the conversation and decide when to reply.

## Beta RC choose a model

Open **Models** in the sidebar. To start, save one provider, add one model and assign it to **Planner**. Leave **Replyer** on **Follows Planner** for your first conversation.

1. **Providers → Add provider.** Choose `<Your Provider Name>`. Match the API protocol to the table below, fill in the API base URL and key, then save. Models under this provider share the key. Check how many models a change affects.
2. **Model library → Add model.** Select the provider and click **Load model IDs** or enter `<Your Model ID>`. Use `<Your Model Label>` as a recognizable local name. Start with the protocol default and empty overrides. Save.
3. **Tasks → Planner → Settings.** Choose the model and click **Test**. The test sends a sample conversation and may cost money. Click **Apply** after success. For an existing selection, use **Compare and switch**. Review changes in **Switch history**.
4. Send a new question in your local chat. Open [View steps](/en/chat/#follow-one-message) to check which model handled it. Testing alone leaves the current selection unchanged.

### Do I need a separate Replyer?

When Replyer follows Planner, one model decides whether to speak and writes the ordinary reply. To try a different writing style, add another model to the library. Under **Replyer → Settings**, choose it, test it and click **Apply separate Replyer**.

A separate Replyer receives authorized text, personality context and the planning draft or tool result. A turn can involve two separately billed generations even when both roles use the same model. Select **Follow Planner** to combine the roles again. Check picture permissions in **Personality & memory** whenever you switch models.

For Vision and embeddings use **Tasks → Settings → Test → Apply**, then grant access in **Personality & memory**. [See the provider, library and task JSON](/en/json/#beta-rc-providers-models-and-roles).

### Request a reasoning summary

On Beta RC, you can ask **OpenAI Responses** or **Gemini** for a short explanation during chat. Aionema leaves requests off by default. To request summaries for the Planner alone, follow these steps.

1. Open **Models → Tasks → Planner → Settings**, choose the model and open **Role overrides**.
2. Set **Reasoning summary** to **Request** and save. **Do not request** overrides an inherited request. **Inherit** uses the existing setting and shows its current value when available.
3. Send a new message. Select [View steps](/en/chat/#follow-one-message) under it and expand the matching model call. **Reasoning summary from the provider** or **Reasoning text from the provider** appears only if the service supplied it.

Use **Providers** to set a shared default or **Model library** to adjust one model. A separate **Replyer** can have its own setting. A Replyer that follows Planner uses the Planner’s setting. [See the JSON field](/en/json/#reasoning-summary).

## Fill in the form

This form is for **alpha.24**. On Beta RC the connection fields are under Providers and model IDs are in the Model library.

Go to **Models → Add service**. Get the model ID and API key from your provider. For a service you host, find its API address too.

| Field | What to enter |
| --- | --- |
| Profile name | `<Your Profile Name>`. Use a distinct label for each service to avoid overwriting one |
| Protocol | Match the provider’s interface using the table below |
| Model ID | `<Your Model ID>`. Copy the exact ID available to your account, including capitalization |
| API base URL | `<Your API Base URL>` when needed. Keep the version path and omit the final operation |
| API key | Paste the key privately in the console. Leave it empty for a compatible service without authentication. Keep the administrator token separate |
| Custom parameters | Start with empty fields until your first successful reply |

| Provider interface | Choose | Base URL |
| --- | --- | --- |
| OpenAI Responses | OpenAI Responses | Leave blank for the official service. This uses `/responses` |
| OpenAI-compatible Chat Completions | OpenAI compatible · Chat Completions | Required. If the example ends in `/v1/chat/completions`, keep the path through `/v1` |
| DeepSeek | DeepSeek | Leave blank for the official service |
| Qwen | Qwen | Use your workspace and key region, keeping `/compatible-mode/v1` |
| Google Gemini | Google Gemini | Leave blank for the official service |

Click **Save service**. Under **Planning & replies**, select **Use this service** for the first binding. Look for **In use**. The selection applies to every current and future group and direct chat for this bot.

## Verify the connection

Ask a fresh question in a local chat, such as “I have eggs and tomatoes. What can I make for dinner?” Check the console for errors and your provider’s usage page for the request. Saving validates the form. The first request tests the connection.

- **Connection failed.** Check the protocol and base URL. Inside Docker, `127.0.0.1` points to the container. Use an address the container can reach.
- **Authentication or model error.** Check the account, model ID and region. Saving over a profile requires entering the key again and checking the binding. Replacing a key invalidates the old binding.
- **More requests than replies.** A model request can end in silence. Authorized group messages may incur charges without a mention. [Review access and usage](/en/pacing/).

## Adjust length and response time

On Beta RC, open **Settings** for the relevant role under **Models → Tasks** or edit a specific model in the library. Each field uses the first available value in this order — role override, model parameter, provider default, then task default. A separate Replyer inherits missing task defaults from Planner. Following Planner uses its effective parameters directly. On alpha.24, go to **Models → Planning & replies → Task parameters**. For one model, choose **Parameters** on its row. On alpha.24 each field uses the model override first, then the task value, then the default. Clear a field and save to inherit its value. Tuning alone does not require the key again.

| Parameter | What to try |
| --- | --- |
| Temperature, 0–2 | Lower it for more consistent wording |
| Top P, 0–1 | Limits the range of candidate words. Change one setting at a time |
| Maximum output, 1–131072 | Defaults to 1024 tokens. A very low limit can cut off replies |
| Reasoning effort | Choose a supported level or leave empty |
| Timeout, 1–600 seconds | Defaults to 60. Check connectivity before increasing it |

Saved settings apply to new requests. Preview the combined values using the reference task or model. If the provider rejects a setting, clear the field you changed most recently.

## Choose a model for pictures and search

In **Models → Tasks** on Beta RC or **Models → Model tasks** on alpha.24, choose a saved service for each task you need. Click **Test**, review the result, time, model ID and usage, then click **Apply**. Tests use sample text or images and can incur charges.

| Goal | Task | Successful result |
| --- | --- | --- |
| Understand pictures | Vision | Describes the red circle on a blue background |
| Find pictures with different wording | Text embeddings | Returns a vector dimension |
| Find similar pictures | Image embeddings | Image test succeeds and shows the dimension |

For basic image descriptions, start with Vision alone. The deployer chooses what can go to these services in [Visual memory](/en/memory/). After changing a service or settings that affect the test, test again, apply and review consent.

## Find text by meaning

To find “Meet at the north gate” by asking “Where did we get together last time?”, try **Semantic text memory** in Beta RC. [Local search](/en/memory/#find-something-you-discussed-earlier) also works with keywords. Text and picture permissions are separate.

1. As the deployer, open **Models → Tasks**. Choose a service for **Text embeddings**, test it, review the result and click **Apply**.
2. Open **Models → Personality & memory → Semantic text memory**. Select the chat and check the recipient’s address and model. Once authorized, the service can receive new messages from this chat and the titles and text of memories derived from them.
3. Set **Daily calls for this chat** to 1–10,000. Queries, indexing and failed requests share the same allowance. Review the consent and click **Enable for this chat**. Repeat separately for any other group you choose.
4. Send a new authorized message and refresh the indexed, queued and daily call counts. Review and authorize again after changing the recipient.

### Include earlier records

Select 1–1,000 recent earlier records and click **Preview earlier records**. Check the chat, recipient, record count, size and estimated calls. If you agree, choose **Approve this batch**. Each click on **Process next batch** sends authorized titles and text for up to eight jobs. The results become available together when the batch finishes.

Use **Pause** to wait. After a failure, check the service and allowance, then choose **Resume and retry unfinished jobs**. Retries count too. **Cancel historical batch** stops this batch. **Revoke and clear** removes this chat’s text vectors and jobs while retaining original memories and today’s usage. It cannot recall requests already sent.

### Adjust search order locally

Under **Models → Personality & memory → Local semantic reranking**, export the current JSON first. To favor records containing more of the words you searched for, try increasing just **Query coverage**. Choose **Review weights** to inspect all five proportions, then **Confirm and enable**.

Use integers from 0 to 100, with at least one positive weight. Aionema normalizes the available weights and skips semantic similarity when vectors are missing. This step runs locally on records the bot can already access. **Disable** returns to base retrieval and keeps your settings. [File format and consent requests](/en/json/#text-memory-and-local-reranking) · [Personality and recall order](/en/ethos/#does-personality-change-recall-order).

## Compare, switch and roll back

1. Save a candidate under a new name. Choose a chat you can use for comparison and select **Compare and switch**.
2. Select up to 32 shareable records. Review the four questions and the input preview locally.
3. Run the simulation. Each external service receives up to four requests. Compare the answers and usage. Trial replies stay in the comparison.
4. Confirm the switch if you want to use that model. Open the binding history to restore a previous available version. **Unassign model** stops ordinary platform chats from using it.

Switching affects all chats and may clear existing visual search records. Review the confirmation before continuing. [Profile JSON](/en/json/#save-and-select-a-model) · [Tuning and task JSON](/en/json/#parameters-and-model-tasks)
