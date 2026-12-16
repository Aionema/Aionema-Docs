---
title: 参数与试测 JSON
description: 核对模型参数、角色覆盖、试测记录和推理摘要字段。
sidebar:
  label: 参数与试测
---

管理台操作见[模型参数](/models/parameters/)。示例中的占位符和版本号需按[读取与保存流程](/json/)替换。

## 任务参数与试测

「任务参数」先读 `GET /api/model-tuning`，再向同一路径 `POST`。取 `life`、`version` 和所选任务原有的覆盖值。这里给聊天任务设置温度和超时。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "task": "chat",
  "values": {
    "temperature": 0.5,
    "timeout_seconds": 55
  }
}
```

`values` 是整行设置。可选 `temperature`、`top_p`、`max_output_tokens`、`timeout_seconds` 和 `reasoning_effort`。省略一项即恢复继承。单个模型的「参数」用对应的 `name` 和 `generation` **替换** `task`。添加服务时，思考力度的写法是 `config.reasoning.effort`。

Beta RC 若只改某个模型在某一分工的表现，保留 `task` 并同时传入该模型的 `name`、`generation` 和这一项完整的 `values`。调参时规划模型的任务名是 `chat`，独立回复用 `replyer`。应用分工时角色名才用 `planner` 或 `replyer`。

「模型分工」先读 `GET /api/model-tasks`。从 `items` 取该任务的 `version`，从 `profiles` 取服务的 `name` 和 `generation`。三项任务分别是 `vision`、`text_embedding` 和 `image_embedding`。向 `POST /api/model-tasks/probe` 提交试测，可能计费。

```json
{
  "life": "<Life ID>",
  "task": "vision",
  "version": 0,
  "name": "<Your Vision Profile>",
  "generation": "<Profile Generation>"
}
```

确认同一任务的 `last.probe` 有结果、`last.error` 为空，核对服务和版本。用返回的最新 `version` 和 `last.id` 向 `POST /api/model-tasks/bind` 提交应用。重读后看 `binding.valid`。

```json
{
  "life": "<Life ID>",
  "task": "vision",
  "version": 1,
  "probe_id": "<Successful Probe ID>"
}
```

## 推理摘要

Beta RC 的 [推理摘要选项](/models/parameters/#推理摘要)对应 `reasoning_summary`。在 OpenAI Responses 或 Gemini 的聊天设置中，`true` 表示请求，`false` 表示明确不请求，省略字段表示继承。所有层级都没设置时默认不请求。

| 修改位置 | 字段 |
| --- | --- |
| 供应商默认参数 | `defaults.reasoning_summary` |
| 模型库里的模型参数 | `overrides.reasoning_summary` |
| 规划或独立回复的角色参数 | `values.reasoning_summary`，调参时 `task` 分别为 `chat` 或 `replyer` |

下面只为指定模型的 Planner 请求摘要。先读 `GET /api/model-tuning`，替换版本和模型信息，保留该模型 `role_overrides.chat` 里其他已设置的参数，再向同一路径 POST。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "task": "chat",
  "name": "<Your Model Label>",
  "generation": "<Model Generation>",
  "values": {
    "reasoning_summary": true
  }
}
```

保存后在对应模型的 `effective.chat.reasoning_summary` 核对生效值。要恢复继承，只从完整的 `values` 中去掉这一项。视觉理解和向量任务不接收该字段。
