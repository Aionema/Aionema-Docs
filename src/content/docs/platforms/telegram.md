---
title: Telegram
description: 设置 Telegram 长轮询或 Webhook，登记私聊、群组和话题。
---

在 Beta RC 中，用部署者令牌登录后打开「适配器 → Telegram Bot API」。使用 alpha.24 时，直接跳到下方的回调设置。

## Beta RC 长轮询

1. 在「适配器 → Telegram Bot API」填写完整 Bot Token。官方 Bot API 地址保留 `https://api.telegram.org`。恒宇会主动获取新消息，使用长轮询时无需准备公开网址。
2. 点「测试连接」，核对账号后点「保存并连接」。测试只检查服务和账号。若提示已有 webhook，先确认旧服务确实要停用，再由账号管理者切换接收方式。恒宇会保留原回调。一个机器人只运行一个轮询实例。
3. 断线重试默认 5 秒，可设 1–300 秒。轮询超时默认 25 秒，可设 1–50 秒。只想先保存，选「保存为停用」。

### 会话授权

账号识别成功后，用测试私聊发一条消息。在「会话接入」选择「添加会话」，核对账号和会话编号，先选「只收消息」。再发一条消息，确认目标无误后改为「正常收发」。

## alpha.24 Webhook

按[环境变量设置说明](/platforms/#alpha24-环境变量)把下方字段交给启动恒宇的终端或 Docker。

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

## 验证与排错

从已登记的账号发送新消息，先检查管理台里的原话，再看平台上的回复。如果长轮询一直断开，先检查旧 Webhook 和其他轮询程序。论坛消息还需要核对话题编号。

[来源与权限](/webui/access/) · [消息收发排查](/faq/chat/) · [连接 JSON](/json/platforms/)
