---
title: 插件管理 JSON
description: 配置、更新、回退、重装以及诊断和重载的请求格式。
sidebar:
  label: 插件管理
---

管理台操作见[插件市场](/plugins/)。示例中的占位符和版本号需按[读取与保存流程](/json/)替换。

## 插件配置

从 `GET /api/plugins` 找到已安装插件的 `key` 和 `version_token`。下例是[星光插件](/plugins/)「保存主体配置」发往 `POST /api/plugins/manage` 的内容。其他插件的可填项以各自详情页为准。

```json
{
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>",
  "action": "configure",
  "config": {
    "greeting": "<Your Greeting>",
    "step": 1,
    "show_count": true
  }
}
```

`greeting` 是问候语，`step` 是每次增加的数量，`show_count` 控制是否显示计数。`configure` 保存设置。启用和卸载分别需要确认。

## 版本与数据保留

**Beta RC**。先读 `GET /api/plugins?view=installed`，从目标条目取 `key` 和 `version_token`。从[插件详情](/plugins/manage/#更新与回退)点「查看更新」时，`POST /api/plugins/review` 可以这样写。

```json
{
  "action": "update",
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>"
}
```

核对版本差异、授权和 `storage`。`expires_in_seconds` 表示预览还可用多少秒。预览最多有效 15 分钟，`review_id` 只用于这次登录、这个机器人和这次操作。用户确认更新并希望沿用已有数据，且 `storage.can_keep` 为 `true` 时，向 `POST /api/plugins/manage` 提交下例。

```json
{
  "action": "update",
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>",
  "review_id": "<Review ID>",
  "data_policy": "keep",
  "confirm": true
}
```

- 回退时，两次请求的 `action` 都改用 `rollback`，从回退预览重新取 `review_id`。更新和回退都会停用插件。重新读取状态，核对配置后再单独授权。
- 没有已存数据时省略 `data_policy`。有数据时选 `keep` 沿用，或在用户明确同意永久清空后选 `clear`。无法沿用时先停下来，不能自动改成清空。预览过期或提交结果不明时，先查当前状态。
- 卸载用 `action: "remove"`、当前 `key` 和 `version_token`、`confirm: true`。有数据时选择 `data_policy`。`keep` 只保留各会话的插件数据。停用用 `action: "disable"`，无需选择数据处理方式。

重装时，从市场对应条目的 `restorable[]` 取用户指定副本的 `token`。下面是「安装并恢复」发送到 `POST /api/plugins/manage` 的请求。来源、版本和文件内容都要匹配。使用本次市场条目的编号和版本信息。

```json
{
  "action": "install",
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>",
  "data_policy": "restore",
  "restore_token": "<Selected Retained Data Token>",
  "confirm": true
}
```

## 运行状态

**Beta RC**。部署者在 `GET /api/plugins` 的目标条目里查看 `health` 和 `has_history`。展开[调用与管理记录](/plugins/manage/#调用记录与故障排查)时，向 `POST /api/plugins/history` 提交当前条目的两个字段。

```json
{
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>"
}
```

响应中的 `entries` 按时间从新到旧排列，`limit` 是同一来源的记录上限。`lost` 是本次启动以来未能保存的诊断记录数。调用是否成功和消息是否送达分开记录。

只有在用户确认重载已启用的插件后，才把 `"action": "reload"` 和 `"confirm": true` 加入上面的对象，向 `POST /api/plugins/manage` 提交。重载后重新读取插件列表。插件数据会保留，在途结果会丢弃。
