---
title: 图文与人格 JSON
description: 区分图文授权、持续人格以及记忆排序的参数与作用范围。
sidebar:
  label: 图文与人格
---

管理台操作见[持续人格与 Ethos5M](/ethos/)。示例中的占位符和版本号需按[读取与保存流程](/json/)替换。

## 图文记忆和持续人格

「图文记忆」由部署者读写 `/api/visual-memory`。下面示例适用于已经绑定聊天模型和图片理解、并明确同意发送群聊图片的场景。`token` 来自该设置的最新 GET 响应，与登录令牌不同。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "token": "<Visual Settings Token>",
  "enabled": true,
  "semantic": false,
  "image_semantic": false,
  "allow_direct": false,
  "first_frame": false,
  "vision_output_tokens": 1536,
  "daily_limit": 100,
  "confirm": true
}
```

`semantic` 是文字语义检索，`image_semantic` 是相似图检索，`allow_direct` 决定是否包含私聊。`daily_limit` 是每日调用上限。只有核对完服务、资料范围和清理影响并获得同意后，才能提交 `confirm: true`。

`first_frame` 控制是否允许识别动图首帧。`vision_output_tokens` 是[单次识图输出上限](/memory/images/)，范围 1–131,072。省略会保留现值，显式传 `null` 恢复继承，继承值见 `inherited_vision_output_tokens`。单独改上限时沿用原有全部授权开关和 `daily_limit`，传 `confirm: false`。每次保存前重新取得版本和令牌。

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

`mode` 可选 `disabled`（基础排序）、`rules`（规则微调）、`observe`（4M 只读观察）、`apply`（4M 参与选择）。后两项要核对已验证的模型包，传入当前的 `package_token`。本机已有文件时省略 `download` 或传 `false`。首次安装请按[管理台的下载和验证步骤](/ethos/)操作。保存后核对 `effective`、`availability` 和 `stale`。必要证据和来源权限仍优先。

## 本机推理设备

先读 `GET /api/local-compute`，查看当前偏好、版本和支持的后端。若部署者选择 GPU 加速，可向同一接口 POST。以下示例使用自动选择。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "enabled": true,
  "backend": "auto"
}
```

`backend` 可填 `auto` 或本机支持的 `cuda`、`rocm`、`opencl`、`mps`。改回 CPU 时填 `enabled: false`。另查最近一次推理结果和回退原因，确认实际使用的设备。

## 自主反思与身份

先读 `GET /api/personality/identity`，获取 `life`、`token`、当前状态和可选来源。以下向同一路径 POST，冻结后续更新，保留已有变化。

```json
{
  "life": "<Life ID>",
  "token": "<Current Identity Settings Token>",
  "change": {
    "action": "mode",
    "controlled": false
  }
}
```

要开启反思，经确认后传 `controlled: true`。每个来源单独授权。重读令牌后，把 `change` 中的字段换成 `action: "source"`、`enabled: true` 和 `scope`。从选中来源的响应中复制完整的 `scope` 对象。撤销时传 `enabled: false`。每次更改后查看记录和结果。
