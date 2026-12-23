---
title: 平台与权限 JSON
description: 测试 QQ 和 Telegram 连接，登记会话并更新收发权限。
sidebar:
  label: 平台与权限
---

管理台操作见[接入概览](/platforms/)。示例中的占位符和版本号需按[读取与保存流程](/json/)替换。

## 适配器连接

部署者先读 `GET /api/connections`。取顶层 `life` 和 `items` 里对应平台自己的 `version`。以下两个示例只测试连接和账号，测试会联系实际服务。[先核对地址和账号](/platforms/#适配器)。

**QQ** 使用 `POST /api/connections/onebot`。`endpoint` 把界面的协议、主机和端口拼在一起。`client_type` 可选 `auto`、`snowluma`、`napcat`、`onebot_v11`。`expected_account` 填机器人 QQ 号或留空。首次连接免密服务时可以省略 `token`。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "action": "test",
  "config": {
    "endpoint": "wss://<Your OneBot Host>:<Your Port>/",
    "client_type": "auto",
    "expected_account": "<Your Bot QQ Number>",
    "token": "<Your OneBot Access Token>",
    "reconnect_seconds": 5,
    "media_origins": []
  }
}
```

**Telegram** 使用 `POST /api/connections/telegram`。`token` 用完整 Bot Token。`poll_timeout` 是一次长轮询的等待秒数，`reconnect_seconds` 是断线后重试间隔。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "action": "test",
  "config": {
    "endpoint": "https://api.telegram.org",
    "token": "<Your Telegram Bot Token>",
    "poll_timeout": 25,
    "reconnect_seconds": 5
  }
}
```

测试通过后，核对用户意图。把同一平台的 `action` 改成 `connect` 就会保存并开始连接，`save` 只保存并停用。`reconnect` 或 `disconnect` 只发 `life`、最新 `version` 和 `action`。保存后重新读取账号状态。登记会话是下一步。

## 平台会话与权限

以下示例创建一个 Telegram 私聊。`POST /api/rooms` 使用 `state.life` 和 `state.operator.name`。`account` 是机器人账号数字，`conversation` 是对方的聊天 ID，均保留字符串形式。QQ 把 `platform` 改成 `onebot`。群聊用 `direct: false`，论坛话题另填数字字符串 `topic`。

```json
{
  "life": "<Life ID>",
  "expected_operator": "<Operator Name>",
  "platform": "telegram",
  "account": "<Bot Account ID>",
  "conversation": "<Telegram Chat ID>",
  "direct": true,
  "topic": null,
  "mode": "receive_only"
}
```

修改已有来源时，在 `GET /api/sources` 的 `sources[]` 中找到目标 `id` 和该行的 `version`。向 `POST /api/sources/<Room ID>` 提交。`active` 为正常收发，`receive_only` 为只收，`disabled` 为停收停发。[权限变更说明](/webui/access/)。

```json
{
  "life": "<Life ID>",
  "expected_operator": "<Operator Name>",
  "version": 0,
  "mode": "receive_only"
}
```

`expected_operator` 填 `GET /api/sources` 返回的 `operator`。「处理新消息」在 `active` 和 `receive_only` 之间切换。`disabled` 先恢复收件。关闭处理会取消待发回复、约定和主动发言授权。

## QQ 事件

从 `GET /api/connections` 取 OneBot 账号、连接的 `version` 和 `event_policy.revision`。复制完整的事件开关到 `POST /api/connections/onebot/events`。示例只开戳一戳，其余项根据原设置保留。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "account": "<Bot Account ID>",
  "revision": 0,
  "events": {
    "poke": true,
    "recall": false,
    "face": false,
    "reaction": false,
    "mute": false
  }
}
```
