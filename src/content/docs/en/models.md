---
title: Add or change a model
description: Fill in the model form, verify a reply and set optional vision, search and timeout preferences.
---

Local rules can remember a simple phrase in the console. For ordinary conversations on QQ or Telegram, choose a chat model to interpret the conversation and decide when to reply.

## Fill in the form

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

Go to **Models → Planning & replies → Task parameters**. For one model, choose **Parameters** on its row. Each field uses the model override first, then the task value, then the default. Clear a field and save to inherit its value. Tuning alone does not require the key again.

| Parameter | What to try |
| --- | --- |
| Temperature, 0–2 | Lower it for more consistent wording |
| Top P, 0–1 | Limits the range of candidate words. Change one setting at a time |
| Maximum output, 1–131072 | Defaults to 1024 tokens. A very low limit can cut off replies |
| Reasoning effort | Choose a supported level or leave empty |
| Timeout, 1–600 seconds | Defaults to 60. Check connectivity before increasing it |

Saved settings apply to new requests. Preview the combined values using the reference task or model. If the provider rejects a setting, clear the field you changed most recently.

## Choose a model for pictures and search

In **Models → Model tasks**, choose a saved service for each task you need. Click **Test**, review the result, time, model ID and usage, then click **Apply**. Tests use sample text or images and can incur charges.

| Goal | Task | Successful result |
| --- | --- | --- |
| Understand pictures | Vision | Describes the red circle on a blue background |
| Find pictures with different wording | Text embeddings | Returns a vector dimension |
| Find similar pictures | Image embeddings | Image test succeeds and shows the dimension |

For basic image descriptions, start with Vision alone. The deployer chooses what can go to these services in [Visual memory](/en/memory/). After changing a service or settings that affect the test, test again, apply and review consent.

## Compare, switch and roll back

1. Save a candidate under a new name. Choose a chat you can use for comparison and select **Compare and switch**.
2. Select up to 32 shareable records. Review the four questions and the input preview locally.
3. Run the simulation. Each external service receives up to four requests. Compare the answers and usage. Trial replies stay in the comparison.
4. Confirm the switch if you want to use that model. Open the binding history to restore a previous available version. **Unassign model** stops ordinary platform chats from using it.

Switching affects all chats and may clear existing visual search records. Review the confirmation before continuing. [Profile JSON](/en/json/#save-and-select-a-model) · [Tuning and task JSON](/en/json/#parameters-and-model-tasks)
