---
title: Model setup
description: Add providers and models, assign the Planner and Replyer, and check the connection.
---

Ordinary replies in the console and on messaging platforms need a chat model. Have your API key, model ID and endpoint ready.

## Providers and model library

Open **Models** in the sidebar. To start, save one provider, add one model and assign it to **Planner**. Leave **Replyer** on **Follows Planner** for your first conversation.

1. **Providers → Add provider.** Choose `<Your Provider Name>`. Match the API protocol to the table below, fill in the API base URL and key, then save. Models under this provider share the key. Check how many models a change affects.
2. **Model library → Add model.** Select the provider and click **Load model IDs** or enter `<Your Model ID>`. Use `<Your Model Label>` as a recognizable local name. Start with the protocol default and empty overrides. Save.
3. **Tasks → Planner → Settings.** Select the model and click **Apply**. **Test** is optional for Planner, Replyer and Learner. It sends a sample conversation and may incur a charge. A test alone leaves the current selection unchanged.
4. Send a new question in a local chat. Open [View steps](/en/webui/history/#model-and-tool-calls) and check which model handled it.

## Provider protocols

| Provider interface | Choose | Base URL |
| --- | --- | --- |
| OpenAI Responses | OpenAI Responses | Leave blank for the official service. This uses `/responses` |
| OpenAI-compatible Chat Completions | OpenAI compatible · Chat Completions | Required. If the example ends in `/v1/chat/completions`, keep the path through `/v1` |
| DeepSeek | DeepSeek | Leave blank for the official service |
| Qwen | Qwen | Use your workspace and key region, keeping `/compatible-mode/v1` |
| Google Gemini | Google Gemini | Leave blank for the official service |

## Planner and Replyer

When Replyer follows Planner, Planner decides whether to speak and writes the reply. To use another model for wording, choose **Replyer → Settings**, select the model and click **Apply separate Replyer**. To undo, select **Follow Planner**.

A separate Replyer receives authorized text, persona context and a draft or tool results. Group reviews, search follow-ups, independent replies and background learning can generate separate charges even if several roles use the same model.

[Learner](/en/config/memory/) can be assigned directly after Planner. For embeddings and [image understanding](/en/memory/images/), open **Tasks → Settings → Test → Apply**. Review the relevant permissions under **Personality & memory**. [Web search](/en/models/search/) has its own key and budget.

## Connection checks and troubleshooting

- **Connection failed.** Check protocol and base URL. Inside Docker, `127.0.0.1` means the container. Choose a URL reachable from there.
- **Authentication or model error.** Check account, region and model ID. After editing a shared key, check all affected tasks.
- **Unexpected usage.** Deciding to stay silent can still incur charges. [Check source access and usage](/en/webui/access/).

## Model comparison and rollback

To switch directly, choose another model in **Tasks** and apply it. A Planner switch affects all authorized chats and cancels unsent replies from the old model. Switching Planner also ends the visual memory grant and clears related indexes. Review the impact before switching, then [authorize again](/en/memory/images/) if needed.

**Switch history** shows previous assignments. Use **Roll back** for an available previous version. If you have a comparison in progress, review the sample and authorized records before resuming. External simulations may incur charges.

[Assignment JSON](/en/json/models/) · [Parameters](/en/models/parameters/) · [Messaging platforms](/en/platforms/)
