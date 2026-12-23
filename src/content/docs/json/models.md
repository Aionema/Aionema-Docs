---
title: 模型服务 JSON
description: 配置供应商、模型库、三项聊天分工和联网搜索。
sidebar:
  label: 模型服务
---

管理台操作见[模型配置](/models/)。示例中的占位符和版本号需按[读取与保存流程](/json/)替换。

## 供应商、模型库与分工

对应[模型配置](/models/#供应商与模型库)。按顺序完成以下步骤。保存连接和配置后，还要应用到分工。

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

3. 读取 `GET /api/model-tasks/chat`。`version` 取目标角色的版本，`planner_version` 取 `planner.version`，`tuning_version` 取返回的同名字段。`name` 和 `generation` 来自选中的模型。示例中的 0 都要换成实际值。首次应用或直接切换时，向 `POST /api/model-tasks/chat/bind` 提交下列内容。

```json
{
  "life": "<Life ID>",
  "role": "planner",
  "version": 0,
  "name": "<Your Model Label>",
  "generation": "<Model Generation>",
  "planner_version": 0,
  "tuning_version": 0
}
```

4. 独立回复使用 `role: "replyer"` 和 `replyer.version`，保留当前的规划版本与参数版本。恢复跟随规划时，只提交 `life`、`role: "replyer"`、该角色的 `version` 和 `probe_id: null`。重新读取，核对 `planner.valid` 或 `replyer.valid`。

5. Planner 生效后，独立学习整理可直接用 `role: "learner"`、`learner.version`、最新的规划和参数版本绑定。要交回 Planner，提交 `life`、`role: "learner"`、该角色的 `version` 和 `probe_id: null`。重读 `learner.mode` 和 `learner.today` 核对模式与用量。

可选试测向 `POST /api/model-tasks/chat/probe` 提交 `life`、`role`、`version`、`name`、`generation`，可能产生费用。应用前重新读取当前状态。[图片理解与向量任务](/json/parameters/)单独使用试测结果。

## 联网搜索

部署者先读 `GET /api/model-tasks/search`，取 `life`、`version`、`binding` 和今日已用次数 `used`。按[联网搜索](/models/search/)选择服务后，向 `POST /api/model-tasks/search/bind` 提交以下内容。首次绑定或换服务商要在本机填写密钥，同一服务商省略 `key` 可沿用。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "binding": {
    "provider": "tavily",
    "max_rounds": 3,
    "max_results": 3,
    "daily_limit": 50
  },
  "key": "<Your Search API Key>"
}
```

供应商可填 `tavily`、`keenable`、`deepseek`。三项上限依次是每轮搜索次数（1–5）、每次结果数（1–5）和每日请求次数（1–1000，按 UTC 日期）。试测向 `POST /api/model-tasks/search/probe` 提交最新的 `life` 和 `version`，占一次额度。解绑时在这两项之外加 `binding: null`，提交到绑定接口，密钥随之清除。
