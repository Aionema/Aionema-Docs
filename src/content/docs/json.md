---
title: 对照 WebUI 看原始 JSON
description: 区分新建机器人的 birth.json、启动环境变量和管理台请求。逐项查找模型、学习、识图、插件、来源和发言设置。
prev:
  link: /models/
  label: 在管理台配置模型
---

## 先看这项设置存在哪里

| 你想做什么 | 去哪里改 | 保存后 |
| --- | --- | --- |
| 给新机器人起名 | [首次命名页](/chat/)或创建时用一次 `birth.json` | 写入 `life.db`，之后改文件不会改名 |
| 换数据路径、端口、平台账号 | [启动环境](/deploy/)或 [Docker](/docker/) | 重新启动，Compose 改配置后用 `up -d` |
| 改模型、学习、图片、插件 | 对应的管理台表单 | 本机保存，后续请求使用新设置 |

日常使用点管理台里的按钮就够了。创建机器人时使用的 `birth.json` 和[本地语义重排配置](#文字记忆和本地重排)可以保存成文件。其余示例展示的是管理台请求。请按对应入口操作，保留 `life.db`、`console.db` 由程序管理。

### 看一次真实的保存过程

登录自己的管理台。打开浏览器开发者工具的「网络」，筛选 `/api/`，再到「学习设置」改动一个你确实要改的选项并保存。检查相应请求的「载荷」和「响应」。重新打开设置确认。分享示例前移除密钥、令牌、Cookie 和聊天资料。

### 给助手的读写顺序

1. 使用用户授权的本机登录会话。需要单独登录时，`POST /api/login` 的请求体为 `{"token":"<Your Administrator Token>"}`。在本机私下输入，后续请求保留服务器签发的会话 Cookie。管理台请求带 `X-Aionema-Request: console`，发送 JSON 时带 `Content-Type: application/json`。地址使用用户确认的管理台地址。
2. 先 `GET /api/state`。核对 `version`（程序版本）、`operator.name`、`operator.owner`、`life`、`name` 和 `rooms[]`。`rooms[].id` 是本机会话编号，`scope.conversation` 才是平台会话 ID。使用实际值替换尖括号占位符。
3. 再读要修改的那一项。**下面的数字版本是示例**，每次都取对应响应中的整数 `version`。保留用户没有要求改动的字段。保存前展示差异、影响范围、接收资料的服务和可能的费用。授权、下载、外发和清理须由用户确认。
4. 写入后重读核对。`204` 表示成功且没有响应正文。`401` 重新登录，`403` 检查身份、权限与请求头，`409` 重新读取并核对差异。超时先查询结果，避免重复执行。结束独立会话用 `POST /api/logout`。

## 新建机器人

[下载 birth.json 模板](/birth.json) 或[直接填名字](/deploy/#给机器人起名)。用 UTF-8 无 BOM 保存，在新数据目录中执行一次 `aionema-import init "<New Ledger Path>" "<Your Birth File>"`，详见[分系统命令](/deploy/)。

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

**本地 Beta RC**另有简便方式。启动前指定 `AIONEMA_LIFE_NAME`，或在 `GET /api/state` 显示 `setup_required: true` 时由部署者向 `POST /api/setup/life` 提交 `{"name":"<Your Bot Name>"}`。成功后重读状态。已有数据库忽略启动名字，重复创建返回 `409`。不要同时走两条创建路径。

### 从 MaiBot 备份创建

Beta RC 首次登录显示 `setup_required: true` 时，想[从备份开始](/backup/#beta-rc-第一次打开时导入-maibot)，先由部署者选择 ZIP。`POST /api/setup/maibot/inspect` 的请求体是原始 ZIP 字节，使用 `Content-Type: application/octet-stream`。核对返回的范围、待核实和跳过数量。部分导入必须先让用户确认实际覆盖范围。

在同一登录的 15 分钟有效期内，用户确认后，向 `POST /api/setup/maibot/create` 提交 `{"ticket":"<Inspection Ticket>","name":"<Your Bot Name>","confirm":true}`。放弃时向 `POST /api/setup/maibot/cancel` 提交 `{"ticket":"<Inspection Ticket>"}`。先核对状态再决定是否重试，避免用空白创建抢先占用目录。

## Beta RC 供应商、模型库和分工

对应[在管理台选模型](/models/#beta-rc-在管理台选模型)。按顺序完成以下步骤。保存连接和配置后，还要试测并应用。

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

## 模型服务与首次使用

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

## 任务参数和模型分工

「任务参数」先读 `GET /api/model-tuning`，再向同一路径 `POST`。取 `life`、`version` 和所选任务原有的覆盖值。这里给聊天任务设置温度和超时。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "task": "chat",
  "values": {
    "temperature": 0.5,
    "timeout_seconds": 55
  }
}
```

`values` 是整行设置。可选 `temperature`、`top_p`、`max_output_tokens`、`timeout_seconds` 和 `reasoning_effort`。省略一项即恢复继承。单个模型的「参数」用对应的 `name` 和 `generation` **替换** `task`。添加服务时，思考力度的写法是 `config.reasoning.effort`。

Beta RC 若只改某个模型在某一分工的表现，保留 `task` 并同时传入该模型的 `name`、`generation` 和这一项完整的 `values`。调参时规划模型的任务名是 `chat`，独立回复用 `replyer`。应用分工时角色名才用 `planner` 或 `replyer`。

「模型分工」先读 `GET /api/model-tasks`。从 `items` 取该任务的 `version`，从 `profiles` 取服务的 `name` 和 `generation`。三项任务分别是 `vision`、`text_embedding` 和 `image_embedding`。向 `POST /api/model-tasks/probe` 提交试测，可能计费。

```json
{
  "life": "<Life ID>",
  "task": "vision",
  "version": 0,
  "name": "<Your Vision Profile>",
  "generation": "<Profile Generation>"
}
```

确认同一任务的 `last.probe` 有结果、`last.error` 为空，核对服务和版本。用返回的最新 `version` 和 `last.id` 向 `POST /api/model-tasks/bind` 提交应用。重读后看 `binding.valid`。

```json
{
  "life": "<Life ID>",
  "task": "vision",
  "version": 1,
  "probe_id": "<Successful Probe ID>"
}
```

### 推理摘要

Beta RC 的 [推理摘要选项](/models/#怎样请求推理摘要)对应 `reasoning_summary`。在 OpenAI Responses 或 Gemini 的聊天设置中，`true` 表示请求，`false` 表示明确不请求，省略字段表示继承。所有层级都没设置时默认不请求。

| 修改位置 | 字段 |
| --- | --- |
| 供应商默认参数 | `defaults.reasoning_summary` |
| 模型库里的模型参数 | `overrides.reasoning_summary` |
| 规划或独立回复的角色参数 | `values.reasoning_summary`，调参时 `task` 分别为 `chat` 或 `replyer` |

下面只为指定模型的 Planner 请求摘要。先读 `GET /api/model-tuning`，替换版本和模型信息，保留该模型 `role_overrides.chat` 里其他已设置的参数，再向同一路径 POST。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "task": "chat",
  "name": "<Your Model Label>",
  "generation": "<Model Generation>",
  "values": {
    "reasoning_summary": true
  }
}
```

保存后在对应模型的 `effective.chat.reasoning_summary` 核对生效值。要恢复继承，只从完整的 `values` 中去掉这一项。视觉理解和向量任务不接收该字段。

## 学习设置

先读 `GET /api/learning-settings`，再用 `POST /api/learning-settings` 保存。Beta RC 有表达 `expression`、黑话 `jargon`、表情包 `sticker`、人物画像 `person` 和记忆 `memory` 五类。`learn` 控制自动学习，`use` 控制回复时推荐。下例只演示关闭黑话推荐，其他项请保留当前值。alpha.24 使用前三组。

```json
{
  "version": 0,
  "settings": {
    "expression": {
      "learn": true,
      "use": true
    },
    "jargon": {
      "learn": true,
      "use": false
    },
    "sticker": {
      "learn": true,
      "use": true
    },
    "person": {
      "learn": true,
      "use": true
    },
    "memory": {
      "learn": true,
      "use": true
    }
  }
}
```

## 文字记忆和本地重排

在 Beta RC，按关键词[查当前会话](/memory/#想找回上次说过的事)使用 `GET /api/rooms/<Room ID>/long-term`。可选查询参数有 `q`（搜索文字）、`kind`（如 `timeline`、`social`、`disputed`）、`history=true`（含旧版）。按记录查图谱使用同一路径下的 `/graph`。查询文字和编号放进网址时要编码。查看记录和重建本地索引都不会向模型服务发送查询。

### 给一个会话启用文字向量

部署者先读 `GET /api/rooms/<Room ID>/text-memory`。核对 `life`、`room`、`active` 和接收服务 `service`，从 `status.token` 取当前设置凭据。先在「分工」应用文字向量模型。用户同意[发送这个会话的新资料](/models/#按意思找回文字记忆)后，向同一路径 POST。

```json
{
  "life": "<Life ID>",
  "token": "<Text Memory Token>",
  "confirm": true,
  "change": {
    "action": "enable",
    "daily_limit": 50
  }
}
```

历史记忆需要另行预览。下例选最近 20 条，使用最新的 `status.token`。

```json
{
  "life": "<Life ID>",
  "token": "<Text Memory Token>",
  "confirm": false,
  "change": {
    "action": "preview",
    "limit": 20
  }
}
```

核对 `status.preview` 中的数量、字节数和接收方。获得用户对这批记录的确认后，把 `change` 换成 `{"action":"start","limit":20,"receipt":"<Preview Receipt>"}`，使用预览原有的条数、`status.preview.receipt` 和最新凭据，设置 `confirm` 为 `true`。

点「处理下一批」会向 `/api/rooms/<Room ID>/text-memory/step` 逐次提交 `life`、最新 `token` 和 `confirm: true`，不带 `change`。一次点击最多推进 8 项。暂停、失败、额度不足或版本冲突时，先重新读取状态。原会话已授权新消息，不代表旧消息也可以发送。

### 导入本地语义重排文件

这是「本地语义重排 → 导入 JSON」接受的文件内容。先把 `<Your Ranking Name>` 整体换成你取的名字，只用字母、数字、空格、短横线、下划线或点，最多 64 个字符。用 UTF-8 保存，文件最多 8 KiB。

```json
{
  "schema": "aionema-local-reranker-v1",
  "name": "<Your Ranking Name>",
  "version": 1,
  "weights": {
    "bm25": 2,
    "semantic": 2,
    "coverage": 3,
    "neighbors": 1,
    "channels": 1
  }
}
```

`schema` 保持原样，`version` 是正整数。五个权重依次对应词项相关性、语义相似度、查询词覆盖、相近候选共同覆盖和检索通道支持。每项填 0–100 的整数，至少一项大于 0。先「检查参数」，再决定是否「确认并启用」。

管理台通过 `GET /api/local-reranker` 取 `life` 和 `revision`。预览时 POST 同一路径，在 `change` 中使用 `action: "preview"`，`config` 填上面文件的完整 JSON **字符串**。用户确认后，`action` 改为 `apply`，原样保留 `config`，并附上预览返回的 `preview.sha256` 作为 `change.sha256`。

## 人格与记忆排序

部署者读取 `GET /api/memory-ranker`。检查 `can_change`、`availability` 和 `weights`，从响应复制 `life` 和三个版本号。以下是用户选择[规则微调](/ethos/#人格会改变回忆顺序吗)并确认后，向同一路径提交的示例。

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

`mode` 可选 `disabled`（默认）、`rules` 和 `observe`。保存后看 `effective` 确认实际生效的模式。`observe` 需要已通过校验的本机排序包和接口返回的匹配 `package_token`。缺少文件或授权时使用基础排序，不能用示例分数代替。

## 图文记忆和持续人格

「图文记忆」由部署者读写 `/api/visual-memory`。下面示例适用于已经绑定聊天模型和视觉理解、并明确同意发送群聊图片的场景。`token` 来自该设置的最新 GET 响应，与登录令牌不同。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "token": "<Visual Settings Token>",
  "enabled": true,
  "semantic": false,
  "image_semantic": false,
  "allow_direct": false,
  "daily_limit": 100,
  "confirm": true
}
```

`semantic` 是文字语义检索，`image_semantic` 是相似图检索，`allow_direct` 决定是否包含私聊。`daily_limit` 是每日调用上限。只有核对完服务、资料范围和清理影响并获得同意后，才能提交 `confirm: true`。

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

## 插件设置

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

### 插件版本和数据

**Beta RC**。先读 `GET /api/plugins?view=installed`，从目标条目取 `key` 和 `version_token`。从[插件详情](/plugins/#先看变化再决定换不换)点「查看更新」时，`POST /api/plugins/review` 可以这样写。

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

### 插件运行状态

**Beta RC**。部署者在 `GET /api/plugins` 的目标条目里查看 `health` 和 `has_history`。展开[调用与管理记录](/plugins/#命令没反应怎么办)时，向 `POST /api/plugins/history` 提交当前条目的两个字段。

```json
{
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>"
}
```

响应中的 `entries` 按时间从新到旧排列，`limit` 是同一来源的记录上限。`lost` 是本次启动以来未能保存的诊断记录数。调用是否成功和消息是否送达分开记录。

只有在用户确认重载已启用的插件后，才把 `"action": "reload"` 和 `"confirm": true` 加入上面的对象，向 `POST /api/plugins/manage` 提交。重载后重新读取插件列表。插件数据会保留，在途结果会丢弃。

## Beta RC 适配器

部署者先读 `GET /api/connections`。取顶层 `life` 和 `items` 里对应平台自己的 `version`。以下两个示例只测试连接和账号，测试会联系实际服务。[先核对地址和账号](/platforms/#beta-rc-从适配器连接账号)。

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

## 平台会话和收发权限

下面从 **Beta RC** 新建 Telegram 私聊开始。`POST /api/rooms` 使用 `state.life` 和 `state.operator.name`。`account` 是机器人账号数字，`conversation` 是对方的聊天 ID，均保留字符串形式。QQ 把 `platform` 改成 `onebot`。群聊用 `direct: false`，论坛话题另填数字字符串 `topic`。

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

alpha.24 的新建会话没有 `mode`、`life`、`expected_operator` 三项，登记后会使用现有收发和模型设置。需要先限制接收时，暂缓在该版登记。

修改已有来源时，在 `GET /api/sources` 的 `sources[]` 中找到目标 `id` 和该行的 `version`。向 `POST /api/sources/<Room ID>` 提交。`active` 为正常收发，`receive_only` 为只收，`disabled` 为停收停发。[先看切换影响](/pacing/)。

```json
{
  "life": "<Life ID>",
  "version": 0,
  "mode": "receive_only"
}
```

## 聊天节奏和主动发言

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
