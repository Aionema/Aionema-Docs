---
title: 会话与发言 JSON
description: 核对单个会话设置、聊天节奏与主动发言的字段。
sidebar:
  label: 会话与发言
---

管理台操作见[会话管理](/webui/chats/)。示例中的占位符和版本号需按[读取与保存流程](/json/)替换。

## 单个会话的设置

Beta RC 在 `GET /api/rooms/<Room ID>/options` 返回 `version`、`source_version`、`options` 和生效结果 `effective`。从当前响应复制 `options`，只改用户指定的值。下面是群聊示例，向同一路径 POST。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "source_version": 0,
  "options": {
    "alias": "<Your Chat Title>",
    "pinned": true,
    "prompt": "<Your Chat Instructions>",
    "history_limit": 6,
    "mode": "addressed",
    "interval_seconds": null,
    "burst_wait_ms": 1500,
    "group_daily_limit": null,
    "quiet_mode": "inherit",
    "quiet": null,
    "pause_learning": true
  }
}
```

只有群聊才用 `addressed` 和 `group_daily_limit`。私聊可选 `open`、`silent` 或继承，群聊上限用 `null`。`alias` 和 `pinned` 仅调整本机显示，`prompt` 会提供给模型。`history_limit` 留空继承，填 0 省略近期上下文，最多 12 条。`mode` 的 `addressed` 表示只在被点名或引用时回复。`quiet_mode` 取 `inherit`、`off` 或 `custom`。`pause_learning` 暂停新增学习条目。保存后重读 `effective`，遇到 `409` 重新检查两项版本。

展开「查看过程」时，用该会话里原始提问的完整事件编号作为 `event`，将它按网址查询参数编码，读取 `GET /api/rooms/<Room ID>/turn-trace?event=<Encoded Event ID>`。只在授权范围内查看，缺失的服务说明保持为空。

## 聊天节奏与主动发言

**Beta RC**。以下各项先 GET 再 POST 同一路径。`/api/rooms/<Room ID>/participation` 的 `configure` 修改全部会话的节奏。例子设为只在点名时回复，等 1.5 秒再发，东八区群聊 22:00 至次日 08:00 保持安静。

```json
{
  "action": "configure",
  "life": "<Life ID>",
  "version": 0,
  "policy": {
    "group_mode": "addressed",
    "group_interval_seconds": 0,
    "direct_interval_seconds": 0,
    "group_daily_limit": 0,
    "burst_wait_ms": 1500,
    "quiet": {
      "start_minute": 1320,
      "end_minute": 480,
      "offset_minutes": 480,
      "groups_only": true,
      "allow_mentions": false
    }
  }
}
```

`group_mode` 可选 `open`、`addressed`、`silent`。两个间隔单位是秒，`group_daily_limit` 限制每日未点名接话，`burst_wait_ms` 单位是毫秒。`quiet` 的起止值是距午夜的分钟数，`offset_minutes` 是固定时区偏移，`groups_only` 限于群聊，`allow_mentions` 允许点名例外。关闭免打扰用 `null`。

只暂停当前会话时用 `action: "pause"`、`life`、`version` 和 `minutes`，省去 `policy`。此处版本取 `status.pause_version`。可填 15、60、240、1440 分钟，填 0 提前恢复。

`/api/rooms/<Room ID>/initiative` 单独管理跟进。下例开启约定跟进，另外两个等待时间为零，计划过期时间 300 秒，每日最多规划三次。改全局规则会清空已有待跟进事项。

```json
{
  "action": "configure",
  "life": "<Life ID>",
  "version": 0,
  "policy": {
    "commitments": true,
    "offset_minutes": 480,
    "follow_up_seconds": 0,
    "opening_seconds": 0,
    "window_seconds": 300,
    "daily_limit": 3
  }
}
```

允许向某个具体会话主动发言是另一步。在用户核对目的地后，取同一接口最新版本，用 `action: "authorize"`、`life`、`version`、`enabled` 提交，省去 `policy`。撤销时 `enabled` 为 `false`，会清空这个会话的待跟进事项。
