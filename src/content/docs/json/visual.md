---
title: 图文与人格 JSON
description: 区分图文授权、持续人格以及记忆排序的参数与作用范围。
sidebar:
  label: 图文与人格
---

管理台操作见[持续人格与 Ethos5M](/ethos/)。示例中的占位符和版本号需按[读取与保存流程](/json/)替换。

## 图文记忆和持续人格

「图文记忆」由部署者读写 `/api/visual-memory`。下面示例适用于已经绑定聊天模型和视觉理解、并明确同意发送群聊图片的场景。`token` 来自该设置的最新 GET 响应，与登录令牌不同。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "token": "<Visual Settings Token>",
  "enabled": true,
  "semantic": false,
  "image_semantic": false,
  "allow_direct": false,
  "daily_limit": 100,
  "confirm": true
}
```

`semantic` 是文字语义检索，`image_semantic` 是相似图检索，`allow_direct` 决定是否包含私聊。`daily_limit` 是每日调用上限。只有核对完服务、资料范围和清理影响并获得同意后，才能提交 `confirm: true`。

「持续人格」读写 `/api/personality`。使用该页返回的 `life`、`version` 和 `model_version`。下面适用于模型已经装好、用户已授权、没有待延续档案的情形。`download` 为 `false` 时不请求下载。有待延续资料时请用[管理台选择](/ethos/)。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "model_version": 1,
  "enabled": true,
  "download": false
}
```

## 人格与记忆排序

部署者读取 `GET /api/memory-ranker`。检查 `can_change`、`availability` 和 `weights`，从响应复制 `life` 和三个版本号。以下是用户选择[规则微调](/ethos/#人格与记忆排序)并确认后，向同一路径提交的示例。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "model_version": 1,
  "personality_version": 1,
  "mode": "rules",
  "confirm": true
}
```

`mode` 可选 `disabled`（默认）、`rules` 和 `observe`。保存后看 `effective` 确认实际生效的模式。`observe` 需要已通过校验的本机排序包和接口返回的匹配 `package_token`。缺少文件或授权时使用基础排序，不能用示例分数代替。
