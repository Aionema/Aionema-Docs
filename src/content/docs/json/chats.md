---
title: 会话与发言 JSON
description: 核对单个会话设置、聊天节奏与主动发言的字段。
sidebar:
  label: 会话与发言
---

管理台操作见[会话管理](/webui/chats/)。示例中的占位符和版本号需按[读取与保存流程](/json/)替换。

## 单个会话的设置

`GET /api/rooms/<Room ID>/options` 返回 `version`、`source_version`、`options` 和生效结果 `effective`。从当前响应复制 `options`，只改用户指定的值。下面是群聊示例，向同一路径 POST。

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
    "pause_learning": true,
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

只有群聊才用 `addressed`、`required`、`required_only` 和 `group_daily_limit`。私聊可选 `open`、`silent` 或继承，群聊上限用 `null`。`alias` 和 `pinned` 仅调整本机显示，`prompt` 会提供给模型。`history_limit` 留空继承，填 0 省略近期上下文，最多 128 条。`mode` 的 `addressed` 表示只在被提及时判断是否回复。`quiet_mode` 取 `inherit`、`off` 或 `custom`。`pause_learning` 暂停新增学习条目。保存后重读 `effective`，遇到 `409` 重新检查两项版本。

展开「查看过程」时，用该会话里原始提问的完整事件编号作为 `event`，将它按网址查询参数编码，读取 `GET /api/rooms/<Room ID>/turn-trace?event=<Encoded Event ID>`。只在授权范围内查看，缺失的服务说明保持为空。

群聊的 `options.group_planning` 覆盖[默认设置](/json/memory/)。单个字段用 `null` 表示继承，区间只填一端会使用那个固定值。`wait_ms` 是合批等待，`burst_wait_ms` 是发出回复前的等待。私聊省去群聊配置块。

「处理新消息」通过[来源权限接口](/json/platforms/)独立生效。切换后重新读取来源版本，下次保存 `options` 使用新的 `source_version`。

## 聊天节奏与主动发言

以下各项先 GET 再 POST 同一路径。`/api/rooms/<Room ID>/participation` 的 `configure` 修改全部会话的节奏。例子设为只在被提及时决定是否回复，等 1.5 秒再发，东八区群聊 22:00 至次日 08:00 保持安静。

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

`group_mode` 可选 `open`（自主参与）、`addressed`（被提及时再决定）、`required`（提及必回，平时自主参与）、`required_only`（只回提及且必回）和 `silent`（只观察）。两个间隔单位是秒，`group_daily_limit` 限制每日未点名接话，`burst_wait_ms` 单位是毫秒。`quiet` 的起止值是距午夜的分钟数，`offset_minutes` 是固定时区偏移，`groups_only` 限于群聊，`allow_mentions` 允许点名例外。关闭免打扰用 `null`。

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
