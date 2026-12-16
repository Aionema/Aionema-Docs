---
title: 接入 QQ 或 Telegram
description: 先把平台消息送到恒宇，再用管理台选定可以聊天的账号、群和私聊。
---

先在[管理台试聊](/chat/)，再[选好模型](/models/)。侧栏有「适配器」就从下面开始。用 alpha.24 下载包，请跳到[启动时设置账号](#账号信息填在哪里)。

## Beta RC 从适配器连接账号

用部署者令牌登录，点「适配器」。每个平台一次连接一个账号。先测试能否认出你的机器人，再选允许它加入的会话。令牌留在这台机器上，变更服务地址时需要重填。

### QQ 正向连接

1. 在 SnowLuma、NapCat 或其他 OneBot v11 客户端登录机器人账号，打开**正向 WebSocket 服务**，找到协议、主机、端口和访问令牌。恒宇主动去连它。
2. 在「适配器 → QQ · OneBot v11」填写对应的 WS 或 WSS、`<Your OneBot Host>` 和 `<Your Port>`。主机栏只填主机名或地址，不含协议和端口。容器里的 `127.0.0.1` 指容器自身，需换成从恒宇能访问到的客户端地址。
3. 客户端类型先选「自动识别」，也可以指定实际客户端。填好访问令牌。「校验 QQ 号」可填机器人 QQ 号，防止连错。点「测试连接」，核对账号再点「保存并连接」。
4. 如需看图，展开「高级设置 → 媒体来源」，每行填一个允许的来源地址，只包含协议、主机和可选端口。

### Telegram 长轮询

1. 在「适配器 → Telegram Bot API」填写完整 Bot Token。官方 Bot API 地址保留 `https://api.telegram.org`。恒宇会主动获取新消息，使用长轮询时无需准备公开网址。
2. 点「测试连接」，核对账号后点「保存并连接」。测试只检查服务和账号。若提示已有 webhook，先确认旧服务确实要停用，再由账号管理者切换接收方式。恒宇会保留原回调。一个机器人只运行一个轮询实例。
3. 断线重试默认 5 秒，可设 1–300 秒。轮询超时默认 25 秒，可设 1–50 秒。只想先保存，选「保存为停用」。

### 指定允许聊天的地方

在测试私聊发一句话，回到「会话接入」查看待添加的会话编号。未登记的会话只列出编号，不把原文写入记忆。点「添加会话」，核对群聊或私聊、账号和话题，先选「只收消息」。**登记后再发一条新消息**，确认目标无误，再去[来源与用量](/pacing/)改为「正常收发」。

需要暂时断开时点「停用」，设置会保留。想使用已保存的参数，点「重新连接」。移除管理台配置后，如果启动环境仍有该平台的旧配置，会改用旧配置。[对照连接 JSON](/json/#beta-rc-适配器)

## 账号信息填在哪里

以下是 **alpha.24 下载包**的 HTTP 回调方式。已经在 Beta RC 使用正向连接或长轮询的账号可以直接看[收发排查](#收得到为什么不回)。

只设置你选用的平台。下面的变量名保持原样，等号右边换成自己的值。密钥只放在自己的设备或服务器上。

- **Docker**。在 `compose.yaml` 旁原有的 `.env` 里追加下面对应的几行，保存后运行 `docker compose up -d`。保留原来的项目名、端口和挂载。不要公开这个文件。
- **Windows**。在启动恒宇的 PowerShell 窗口里设置，写法如 `$env:AIONEMA_ONEBOT_SELF_ID = "<Your Bot QQ Number>"`。密钥可用 `$env:AIONEMA_ONEBOT_SECRET = Read-Host -MaskInput`（[PowerShell 7.1+](https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/read-host#-maskinput)）输入。
- **macOS / Linux**。在启动终端中按 `export AIONEMA_ONEBOT_SELF_ID="<Your Bot QQ Number>"` 的写法设置普通字段。密钥用系统的私密环境设置传入。若使用 Bash，可用 `read -rs AIONEMA_ONEBOT_SECRET && export AIONEMA_ONEBOT_SECRET`，输入后回车。

原生包需要在同一终端用原来的 `AIONEMA_DATA` 和端口[重启](/deploy/)。直接打开程序不会自动读旁边的 `.env` 文件。接入状态可在「平台接入」检查。[核对登记会话和收发权限的 JSON](/json/#平台会话和收发权限)

## QQ · OneBot v11

准备一个已经登录目标 QQ 账号、支持 HTTP 动作和 HTTP POST 上报的 OneBot v11 服务。先找出它的动作地址和回调签名密钥。

```dotenv
AIONEMA_ONEBOT_API_BASE=<Your OneBot HTTP Base URL>
AIONEMA_ONEBOT_SELF_ID=<Your Bot QQ Number>
AIONEMA_ONEBOT_SECRET=<Your Callback Secret>
AIONEMA_ONEBOT_ACCESS_TOKEN=<Your OneBot Access Token>
```

1. `API_BASE` 填恒宇能访问的 OneBot 地址，例如同机部署的 `http://127.0.0.1:<Your OneBot Port>`。`SELF_ID` 填机器人 QQ 号。`SECRET` 两端保持一致。动作服务没有开启认证时，去掉 `ACCESS_TOKEN` 那一行。
2. 重启恒宇。在「新建会话 → QQ · OneBot v11」填「平台账号」为机器人 QQ 号。「会话名称或平台会话 ID」填目标群号或对方 QQ 号。按实际情况选群聊或私聊，话题留空，点「创建会话」。
3. 在 OneBot 服务把 HTTP POST 上报地址设为 `http://127.0.0.1:8787/platforms/onebot`（同机示例），启用与 `SECRET` 一致的签名。跨容器时使用发送方能到达的地址。动作地址负责往外发，上报地址负责收消息。
4. 从登记的私聊发一句话，或在测试群里提及机器人。看管理台是否出现原话，再看 QQ 是否收到回复。

图片取不到时，可用 `AIONEMA_ONEBOT_MEDIA_ORIGINS` 填允许下载的来源，多个地址用逗号分隔。共享文件夹方式用 `AIONEMA_ONEBOT_MEDIA_DIR`。Docker 另加只读挂载，填容器内的路径。[OneBot HTTP 上报说明](https://github.com/botuniverse/onebot-11/blob/d4456ee706f9ada9c2dfde56a2bcfc69752600e4/communication/http-post.md)

## Telegram

准备机器人令牌、用户名、目标聊天的数字 ID 和一个 Telegram 能访问的 HTTPS 地址。可以只把 `/platforms/telegram` 转到恒宇，管理台继续留在本机。

```dotenv
AIONEMA_TELEGRAM_BOT_TOKEN=<Your Telegram Bot Token>
AIONEMA_TELEGRAM_USERNAME=<Your Bot Username>
AIONEMA_TELEGRAM_WEBHOOK_SECRET=<Your Webhook Secret>
```

1. `BOT_TOKEN` 填整串令牌，`USERNAME` 填机器人用户名。自己生成一串随机的 `WEBHOOK_SECRET`，只用英文字母、数字、短横线或下划线，最多 256 字符。令牌与回调密钥分开保存。
2. 重启恒宇。在「新建会话 → Telegram Bot API」里，「平台账号」只填令牌冒号前的数字，「会话名称或平台会话 ID」填写目标聊天的完整数字 ID，保留负号。选群聊或私聊。论坛的每个话题单独登记数字话题 ID。
3. 用你信任的本机 Bot API 工具调用 [setWebhook](https://core.telegram.org/bots/api#setwebhook)。把下面的地址和密钥换成真实值，`secret_token` 与上面的 `WEBHOOK_SECRET` 完全相同。更改回调会替换这个机器人的旧地址。

```json
{
  "url": "https://<Your Public Host>/platforms/telegram",
  "secret_token": "<Your Webhook Secret>",
  "allowed_updates": ["message"]
}
```

4. 用 [getWebhookInfo](https://core.telegram.org/bots/api#getwebhookinfo) 核对地址和最近一次错误。在已登记的私聊里先发 `/start`，再发普通文字。群里试一次明确提及。群隐私设置会影响机器人看到哪些消息。

使用自管 Bot API 时可另设 `AIONEMA_TELEGRAM_API_BASE`。普通连接留空。

## 收得到，为什么不回

在 Beta RC 的「适配器」或 alpha.24 的「平台接入」确认账号后，还要看一条新消息能否出现。没有原话，先查回调地址、签名、账号和会话 ID。有原话，Beta RC 看「模型 → 分工」的规划模型是否已应用，alpha.24 检查「模型服务 → 规划与回答」是否已经绑定。未绑定时，平台普通消息只收件并按设置在本机学习。

**Beta RC**可以先用「只收消息」检查目标，再到[来源与用量](/pacing/)切换「正常收发」。alpha.24 登记会话后即可按现有模型设置处理消息，先用测试私聊。遇到「投递待确认」先看平台有没有收到，避免重复发送。
