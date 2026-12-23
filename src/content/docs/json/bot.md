---
title: 机器人初始化 JSON
description: 为新机器人填写 birth.json，核对首次命名与备份导入请求。
sidebar:
  label: 机器人初始化
---

管理台操作见[机器人配置](/config/bot/)。示例中的占位符和版本号需按[读取与保存流程](/json/)替换。

## 新建机器人

日常部署直接[登录取名](/config/bot/)或从备份导入。只有用脚本预设初始会话时才需要下面的文件。不同创建方式选一种即可。

[下载 birth.json 模板](/birth.json) 或[名称设置](/deploy/#可选的初始化文件)。用 UTF-8 无 BOM 保存，在新数据目录中执行一次 `aionema-import init "<New Ledger Path>" "<Your Birth File>"`，详见[可选的初始化文件](/deploy/)。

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

## 首次登录与人物设定

当 `GET /api/state` 返回 `setup_required: true` 时，部署者可以向 `POST /api/setup/life` 只提交 `{"name":"<Your Bot Name>"}`，也可以加上如下初始设定。返回 `204` 后重新读取状态。重复创建会返回 `409`。只需自动取名时，也可以在首次启动前设置 `AIONEMA_LIFE_NAME`。已有数据库保留原名。

```json
{
  "name": "<Your Bot Name>",
  "persona": {
    "description": "<Your Persona>",
    "aliases": [
      "<Your Alias>"
    ],
    "behavior": "",
    "style": "<Your Speaking Style>",
    "group_guidance": "",
    "direct_guidance": "",
    "likes": [],
    "dislikes": [],
    "evolve_preferences": true
  }
}
```

`group_guidance` 和 `direct_guidance` 分别写群聊和私聊中的相处方式。`aliases`、`likes`、`dislikes` 分别是别名、喜好和厌恶的字符串数组。不填的列表用空数组。`evolve_preferences` 控制偏好是否随经历变化。

已有机器人修改人设时，先读 `GET /api/persona` 并核对 `can_change`。向同一路径 POST，提交 `life`、`version` 和编辑后的完整 `profile`。首次创建时名为 `persona` 的对象在这里叫 `profile`。修改偏好列表会让相应主题从新的初始值重新开始。

## 导入 MaiBot 备份

[首次从 ZIP 导入](/backup/maibot/#首次创建时导入备份)时保留空库。把 ZIP 原始字节以 `application/octet-stream` 发送到 `POST /api/setup/maibot/inspect`。核对数量、跳过项和 `expires_at`。在同一登录的 15 分钟有效期内，用户确认名称和范围后，向 `POST /api/setup/maibot/create` 提交 `{"ticket":"<Inspection Ticket>","name":"<Your Bot Name>","confirm":true}`。放弃时向 `POST /api/setup/maibot/cancel` 只提交 `ticket`。

已有机器人向 `POST /api/intake/backup` 上传 ZIP 原始字节。把返回的 `upload` 作为 `file.upload`，与 `mapping` 一起提交到 `POST /api/intake/preview`。`mapping` 来自选定的来源名（`namespace`）、当前 `life`、已确认的会话映射和条目选择。用户核对后，向 `POST /api/intake/apply` 提交相同的 `file`、`mapping`，加上预览返回的 `ticket` 与 `review.impact.receipt`（填到 `receipt`）。范围变动后重新预览。

查看进度时，每次操作随机生成 32 位十六进制的 `X-Aionema-Progress` 请求头。操作进行期间，用同一登录和同一请求头查询 `GET /api/intake/progress`。是否完成以原请求结果为准。
