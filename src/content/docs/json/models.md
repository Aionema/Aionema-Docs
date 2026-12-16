---
title: 模型服务 JSON
description: 按版本核对模型服务、供应商信息、试测与角色分配。
sidebar:
  label: 模型服务
---

管理台操作见[模型配置](/models/)。示例中的占位符和版本号需按[读取与保存流程](/json/)替换。

## 供应商、模型库与分工

对应[模型配置](/models/#beta-rc-供应商与模型库)。按顺序完成以下步骤。保存连接和配置后，还要试测并应用。

1. 部署者从 `GET /api/model-library` 读取 `life`、`providers` 和 `models`。新增供应商用 `POST /api/model-library/provider`，将示例地址、配置名和密钥换成自己的。密钥只在本机填写。

```json
{
  "life": "<Life ID>",
  "name": "<Your Provider Name>",
  "provider": "openai_compatible",
  "base_url": "<Your API Base URL>",
  "key": "<Your API Key>",
  "clear_key": false,
  "defaults": {
    "timeout_seconds": 60
  }
}
```

2. 在返回的 `providers` 里找刚保存的供应商。把它的 `id` 和 `generation` 分别填入 `provider_id` 和 `provider_generation`。`POST /api/model-library/model` 只需要选择供应商和模型，沿用供应商的密钥。

```json
{
  "life": "<Life ID>",
  "provider_id": "<Provider ID>",
  "provider_generation": "<Provider Generation>",
  "name": "<Your Model Label>",
  "model": "<Your Model ID>",
  "chat_token_field": null,
  "overrides": {}
}
```

3. `GET /api/model-tasks/chat` 返回 `planner`、`replyer` 和 `profiles`。从 `planner.version` 取版本，从所选模型取 `name` 和 `generation`。向 `POST /api/model-tasks/chat/probe` 提交试测，会产生一次模型请求。

```json
{
  "life": "<Life ID>",
  "role": "planner",
  "version": 0,
  "name": "<Your Model Label>",
  "generation": "<Model Generation>"
}
```

4. 先核对返回的模型和试测结果。第一次应用时将同次试测返回的 `role`、`version` 和 `probe_id` 发给 `POST /api/model-tasks/chat/bind`。重读后看 `planner.valid`。更换已有规划模型请使用「比较后切换」。

```json
{
  "life": "<Life ID>",
  "role": "planner",
  "version": 0,
  "probe_id": "<Successful Probe ID>"
}
```

独立回复将两次请求中的 `role` 改成 `replyer`，使用 `replyer.version` 和独立回复的试测结果。回到「跟随规划」时，向同一绑定接口提交 `role` 为 `replyer`、当前 `life`、`version` 和 `probe_id: null`。先确认用户希望哪些服务接收消息。

## alpha.24 服务与首次绑定

下方是 alpha.24 的单表单流程。Beta RC 使用上面的供应商和模型库步骤。

「添加服务 → 保存服务」对应 `POST /api/profiles`。先在 `GET /api/state` 的 `profiles.items` 核对配置名。

```json
{
  "name": "<Your Profile Name>",
  "config": {
    "provider": "openai_compatible",
    "model": "<Your Model ID>",
    "base_url": "<Your API Base URL>",
    "max_output_tokens": 1024,
    "timeout_seconds": 60
  },
  "key": "<Your API Key>"
}
```

`name` 是本机配置名。`config.model` 是服务商的模型 ID。`provider` 可填 `openai`、`openai_compatible`、`deepseek`、`qwen`、`gemini`。兼容接口和 Qwen 需要 `base_url`，按[协议表](/models/)填写。`key` 与 `config` 并列，仅免密兼容服务可用 `null`。管理台拒绝 `api_key_env`。用同名配置保存会替换原服务和密钥。

「使用此服务」对应 `POST /api/profiles/active`。先读 `GET /api/rooms/<Room ID>/binding` 的 `binding.version`。下面是首次绑定，影响整个机器人。已有绑定请走[比较后切换](/models/)。

```json
{
  "room": "<Room ID>",
  "name": "<Your Profile Name>",
  "version": 0
}
```
