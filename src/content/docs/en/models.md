---
title: Model setup
description: Add providers and models, assign the Planner and Replyer, and check the connection.
---

Ordinary replies on messaging platforms need a chat model. Have your API key, model ID and endpoint ready.

**Version**　On Beta RC start under **Models → Providers**. The alpha.24 package uses [Add service](#model-services-in-alpha24).

## Beta RC providers and model library

Open **Models** in the sidebar. To start, save one provider, add one model and assign it to **Planner**. Leave **Replyer** on **Follows Planner** for your first conversation.

1. **Providers → Add provider.** Choose `<Your Provider Name>`. Match the API protocol to the table below, fill in the API base URL and key, then save. Models under this provider share the key. Check how many models a change affects.
2. **Model library → Add model.** Select the provider and click **Load model IDs** or enter `<Your Model ID>`. Use `<Your Model Label>` as a recognizable local name. Start with the protocol default and empty overrides. Save.
3. **Tasks → Planner → Settings.** Choose the model and click **Test**. The test sends a sample conversation and may cost money. Click **Apply** after success. For an existing selection, use **Compare and switch**. Review changes in **Switch history**.
4. Send a new question in your local chat. Open [View steps](/en/webui/history/#model-and-tool-calls) to check which model handled it. Testing alone leaves the current selection unchanged.

## Planner and Replyer

When Replyer follows Planner, one model decides whether to speak and writes the ordinary reply. To try a different writing style, add another model to the library. Under **Replyer → Settings**, choose it, test it and click **Apply separate Replyer**.

A separate Replyer receives authorized text, personality context and the planning draft or tool result. A turn can involve two separately billed generations even when both roles use the same model. Select **Follow Planner** to combine the roles again. Check picture permissions in **Personality & memory** whenever you switch models.

For Vision and embeddings use **Tasks → Settings → Test → Apply**, then grant access in **Personality & memory**. [See the provider, library and task JSON](/en/json/models/#providers-models-and-roles).

## Model services in alpha.24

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

## Connection checks and troubleshooting

Ask a fresh question in a local chat, such as “I have eggs and tomatoes. What can I make for dinner?” Check the console for errors and your provider’s usage page for the request. Saving validates the form. The first request tests the connection.

- **Connection failed.** Check the protocol and base URL. Inside Docker, `127.0.0.1` points to the container. Use an address the container can reach.
- **Authentication or model error.** Check the account, model ID and region. Saving over a profile requires entering the key again and checking the binding. Replacing a key invalidates the old binding.
- **More requests than replies.** A model request can end in silence. Authorized group messages may incur charges without a mention. [Review access and usage](/en/webui/access/).

## Model comparison and rollback

1. Save a candidate under a new name. Choose a chat you can use for comparison and select **Compare and switch**.
2. Select up to 32 shareable records. Review the four questions and the input preview locally.
3. Run the simulation. Each external service receives up to four requests. Compare the answers and usage. Trial replies stay in the comparison.
4. Confirm the switch if you want to use that model. Open the binding history to restore a previous available version. **Unassign model** stops ordinary platform chats from using it.

Switching affects all chats and may clear existing visual search records. Review the confirmation before continuing. [Profile JSON](/en/json/models/#service-profiles-and-first-assignment-on-alpha24) · [Tuning and task JSON](/en/json/parameters/#task-parameters-and-tests)

[Model parameters](/en/models/parameters/) · [Model troubleshooting](/en/faq/models/) · [Connect a platform](/en/platforms/)
