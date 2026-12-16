---
title: 机器人初始化 JSON
description: 为新机器人填写 birth.json，核对首次命名与备份导入请求。
sidebar:
  label: 机器人初始化
---

管理台操作见[机器人配置](/config/bot/)。示例中的占位符和版本号需按[读取与保存流程](/json/)替换。

## 新建机器人

[下载 birth.json 模板](/birth.json) 或[名称设置](/deploy/#机器人名称与数据目录)。用 UTF-8 无 BOM 保存，在新数据目录中执行一次 `aionema-import init "<New Ledger Path>" "<Your Birth File>"`，详见[分系统命令](/deploy/)。

```json
{
  "name": "<Your Bot Name>",
  "source": "native/chat",
  "grants": [
    {
      "scope": {
        "platform": "console",
        "account": "local",
        "audience": "group",
        "conversation": "<Your Chat Name>",
        "topic": null
      },
      "can_send": true
    }
  ]
}
```

- `name` 是机器人名字，`source` 记录从哪里创建。使用本机教程时保留 `native/chat`。
- `grants` 列出初始会话。这里仅有管理台会话，`platform` 保留 `console`、`account` 保留 `local`。
- `conversation` 是会话名，`audience` 选 `group` 或 `direct`。没有话题时 `topic` 用 `null`。这里的 `can_send: true` 允许在这间本地会话里回复。

**本地 Beta RC** 另有简便方式。启动前指定 `AIONEMA_LIFE_NAME`，或在 `GET /api/state` 显示 `setup_required: true` 时由部署者向 `POST /api/setup/life` 提交 `{"name":"<Your Bot Name>"}`。成功后重读状态。已有数据库忽略启动名字，重复创建返回 `409`。不要同时走两条创建路径。

## 导入 MaiBot 备份

Beta RC 首次登录显示 `setup_required: true` 时，想[从备份开始](/backup/maibot/#首次创建时导入备份)，先由部署者选择 ZIP。`POST /api/setup/maibot/inspect` 的请求体是原始 ZIP 字节，使用 `Content-Type: application/octet-stream`。核对返回的范围、待核实和跳过数量。部分导入必须先让用户确认实际覆盖范围。

在同一登录的 15 分钟有效期内，用户确认后，向 `POST /api/setup/maibot/create` 提交 `{"ticket":"<Inspection Ticket>","name":"<Your Bot Name>","confirm":true}`。放弃时向 `POST /api/setup/maibot/cancel` 提交 `{"ticket":"<Inspection Ticket>"}`。先核对状态再决定是否重试，避免用空白创建抢先占用目录。
