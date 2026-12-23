---
title: 日志与系统提示词 JSON
description: 设置日志保留范围、按角色导出调用记录，并从当前版本修改单项提示词。
sidebar:
  label: 日志与提示词
---

按[管理台请求步骤](/json/)操作。使用自己有权访问的登录会话，日志正文和私人指令请留在本机。

## 导出日志

先读 `GET /api/logs`，用返回的 `life` 和日志设置 `version` 替换示例值。以下向 `POST /api/logs/export` 提交，[导出](/webui/history/#导出日志)保留期内图片识别失败的调用摘要。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "format": "jsonl",
  "kind": "error",
  "role": "vision",
  "include_bodies": false,
  "ids": null
}
```

- `format` 选 `text` 或 `jsonl`。`kind` 选 `all`、`error`、`info`、`developer`，分别对应全部、错误、成功、有正文。
- `role` 可选 `all`、`planner`、`replyer`、`learner`、`group_review`、`vision`、`embedding`、`tool`、`token_count`、`other`。
- `ids: null` 表示所有匹配记录。只导出当前列表时传可见记录的编号数组，最多 100 条。成功返回文件，`204` 表示没有匹配项。
- `include_bodies` 通常填 `false`。只有部署者明确要求附上可读正文、记录等级为 `developer` 且 `can_read_bodies` 允许时才改成 `true`。

调整保留设置时先核对 `can_change`，向 `POST /api/logs` 提交 `life`、`version`、`level`（`off`、`error`、`info` 或 `developer`）、`max_mib`（1–1024）和 `days`（1–365）。降低上限或调整记录等级可能立即清理旧记录，保存前请[核对影响](/webui/history/#日志等级与保留时间)。

## 系统提示词

在已获授权的实时研究模式中打开[系统提示词](/webui/settings/#系统提示词)。读取 `GET /api/rooms/<Room ID>/research/prompts`，请求头 `X-Aionema-Branch` 使用当前检修会话的 `branch`，此值请保密。路径中的会话编号用于核对权限，保存会影响同一机器人的所有会话。

只改看图提问时，从读取结果复制 `life`、`version`。把 `templates.planner` 和 `templates.replyer` 的现有正文原样填入顶层对应字段，另将看图提问替换为自己的内容。沿用当前登录和请求头，向同一路径 POST。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "planner": "<Current Planner Instructions>",
  "replyer": "<Current Replyer Instructions>",
  "templates": {
    "vision_query": "<Your Vision Question>"
  }
}
```

`templates` 只填需要修改的其他条目。恢复某一项时使用 `defaults` 中对应的正文。保留模板所需的占位符。保存后重新读取核对。遇到 `409`，取最新版本，检查差异后再操作。独立实验不能写入这些设置。
