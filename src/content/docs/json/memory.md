---
title: 学习与检索 JSON
description: 学习偏好、历史记忆补建、查询接口和重排文件示例。
sidebar:
  label: 学习与检索
---

管理台操作见[记忆配置](/config/memory/)。示例中的占位符和版本号需按[读取与保存流程](/json/)替换。

## 学习设置

先读 `GET /api/learning-settings`，再用 `POST /api/learning-settings` 保存。可设置表达 `expression`、黑话 `jargon`、表情包 `sticker`、人物画像 `person` 和记忆 `memory` 五类。`learn` 控制自动学习，`use` 控制回复时推荐。下例只演示关闭黑话推荐，其他项请保留当前值。

```json
{
  "version": 0,
  "settings": {
    "expression": {
      "learn": true,
      "use": true
    },
    "jargon": {
      "learn": true,
      "use": false
    },
    "sticker": {
      "learn": true,
      "use": true
    },
    "person": {
      "learn": true,
      "use": true
    },
    "memory": {
      "learn": true,
      "use": true
    },
    "preferences": {
      "history_limit": 12,
      "learning_threshold": 1,
      "half_life_days": 14,
      "recall_limit": 4,
      "cooldown_minutes": 10
    },
    "group_planning": {
      "min_messages": 2,
      "max_messages": 5,
      "min_probability": 60,
      "max_probability": 100,
      "wait_ms": 800,
      "recent_messages": 3,
      "preview_chars": 384
    }
  }
}
```

先复制完整的 `settings`。`preferences` 依次控制近期上下文（0–128 条）、自动联想的独立证据门槛（1–5 份）、半衰期（1–3650 天）、每轮自动联想（0–4 条）和重复联想间隔（0–1440 分钟）。`group_planning` 是[群聊默认值](/pacing/)，按消息条数、百分比和毫秒填写。`preview_chars: 0` 表示使用全文。只改某一个开关时，其他值沿用读取结果。

## 长期记忆查询

按关键词[当前会话查询](/memory/#搜索与版本历史)使用 `GET /api/rooms/<Room ID>/long-term`。可选查询参数有 `q`（搜索文字）、`kind`（如 `timeline`、`social`、`disputed`）、`history=true`（含旧版）。按记录查图谱使用同一路径下的 `/graph`。查询文字和编号放进网址时要编码。查看记录和重建本地索引都不会向模型服务发送查询。

## 文字向量与历史补建

部署者先读 `GET /api/rooms/<Room ID>/text-memory`。核对 `life`、`room`、`active` 和接收服务 `service`，从 `status.token` 取当前设置凭据。先在「分工」应用文字向量模型。用户同意[发送这个会话的新资料](/config/memory/#文字语义记忆)后，向同一路径 POST。

```json
{
  "life": "<Life ID>",
  "token": "<Text Memory Token>",
  "confirm": true,
  "change": {
    "action": "enable",
    "daily_limit": 50
  }
}
```

历史记忆需要另行预览。下例选最近 20 条，使用最新的 `status.token`。

```json
{
  "life": "<Life ID>",
  "token": "<Text Memory Token>",
  "confirm": false,
  "change": {
    "action": "preview",
    "limit": 20
  }
}
```

核对 `status.preview` 中的数量、字节数和接收方。获得用户对这批记录的确认后，把 `change` 换成 `{"action":"start","limit":20,"receipt":"<Preview Receipt>"}`，使用预览原有的条数、`status.preview.receipt` 和最新凭据，设置 `confirm` 为 `true`。

点「处理下一批」会向 `/api/rooms/<Room ID>/text-memory/step` 逐次提交 `life`、最新 `token` 和 `confirm: true`，不带 `change`。一次点击最多推进 8 项。暂停、失败、额度不足或版本冲突时，先重新读取状态。原会话已授权新消息，不代表旧消息也可以发送。

## 本地重排文件

这是「本地语义重排 → 导入 JSON」接受的文件内容。先把 `<Your Ranking Name>` 整体换成你取的名字，只用字母、数字、空格、短横线、下划线或点，最多 64 个字符。用 UTF-8 保存，文件最多 8 KiB。

```json
{
  "schema": "aionema-local-reranker-v1",
  "name": "<Your Ranking Name>",
  "version": 1,
  "weights": {
    "bm25": 2,
    "semantic": 2,
    "coverage": 3,
    "neighbors": 1,
    "channels": 1
  }
}
```

`schema` 保持原样，`version` 是正整数。五个权重依次对应词项相关性、语义相似度、查询词覆盖、相近候选共同覆盖和检索通道支持。每项填 0–100 的整数，至少一项大于 0。先「检查参数」，再决定是否「确认并启用」。

管理台通过 `GET /api/local-reranker` 取 `life` 和 `revision`。预览时 POST 同一路径，在 `change` 中使用 `action: "preview"`，`config` 填上面文件的完整 JSON **字符串**。用户确认后，`action` 改为 `apply`，原样保留 `config`，并附上预览返回的 `preview.sha256` 作为 `change.sha256`。
