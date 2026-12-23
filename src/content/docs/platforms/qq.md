---
title: QQ（OneBot v11）
description: 设置 QQ 正向 WebSocket 或 HTTP 回调，核对机器人账号与群号。
---

用部署者令牌登录后打开「适配器 → QQ · OneBot v11」。

## 正向 WebSocket

1. 在 SnowLuma、NapCat 或其他 OneBot v11 客户端登录机器人账号，打开**正向 WebSocket 服务**，找到协议、主机、端口和访问令牌。恒宇主动去连它。
2. 在「适配器 → QQ · OneBot v11」填写对应的 WS 或 WSS、`<Your OneBot Host>` 和 `<Your Port>`。主机栏只填主机名或地址，不含协议和端口。容器里的 `127.0.0.1` 指容器自身，需换成从恒宇能访问到的客户端地址。
3. 客户端类型先选「自动识别」，也可以指定实际客户端。填好访问令牌。「校验 QQ 号」可填机器人 QQ 号，防止连错。点「测试连接」，核对账号再点「保存并连接」。
4. 如需看图，展开「高级设置 → 媒体来源」，每行填一个允许的来源地址，只包含协议、主机和可选端口。

### 会话授权

从 QQ 测试私聊发一条消息。新群和私聊会自动出现在侧栏，标为「QQ · 仅接收」。侧栏可显示昵称和头像，确认目标时仍请核对账号和会话编号。此时只保存获准的原文和附件。点「启用回复与学习」，或在[对话设置](/webui/chats/)打开「处理新消息」，再发一条新消息测试。开启前的消息不会补发回复。

### QQ 事件

在适配器中找到这个账号的事件设置。这些事件默认关闭。按需勾选戳一戳、普通 QQ 表情、消息表态与取消、撤回通知、群内禁言与解禁通知，点「保存事件设置」。启用后，Planner 才能在这个账号获准的会话里感知相应事件。已撤回的原文始终停止使用，机器人被禁言时暂停向该群发言。

## HTTP 回调

按[环境变量设置说明](/platforms/#回调环境变量)把下方字段交给启动恒宇的终端或 Docker。

准备一个已经登录目标 QQ 账号、支持 HTTP 动作和 HTTP POST 上报的 OneBot v11 服务。先找出它的动作地址和回调签名密钥。

```dotenv
AIONEMA_ONEBOT_API_BASE=<Your OneBot HTTP Base URL>
AIONEMA_ONEBOT_SELF_ID=<Your Bot QQ Number>
AIONEMA_ONEBOT_SECRET=<Your Callback Secret>
AIONEMA_ONEBOT_ACCESS_TOKEN=<Your OneBot Access Token>
```

1. `API_BASE` 填恒宇能访问的 OneBot 地址，例如同机部署的 `http://127.0.0.1:<Your OneBot Port>`。`SELF_ID` 填机器人 QQ 号。`SECRET` 两端保持一致。动作服务没有开启认证时，去掉 `ACCESS_TOKEN` 那一行。
2. 重启恒宇。需要手动登记时，在「新建会话 → QQ · OneBot v11」填「平台账号」为机器人 QQ 号。「会话名称或平台会话 ID」填目标群号或对方 QQ 号。按实际情况选群聊或私聊，话题留空，点「创建会话」。
3. 在 OneBot 服务把 HTTP POST 上报地址设为 `http://127.0.0.1:8787/platforms/onebot`（同机示例），启用与 `SECRET` 一致的签名。跨容器时使用发送方能到达的地址。动作地址负责往外发，上报地址负责收消息。
4. 从登记的私聊发一句话，或在测试群里提及机器人。看管理台是否出现原话，再看 QQ 是否收到回复。

图片取不到时，可用 `AIONEMA_ONEBOT_MEDIA_ORIGINS` 填允许下载的来源，多个地址用逗号分隔。共享文件夹方式用 `AIONEMA_ONEBOT_MEDIA_DIR`。Docker 另加只读挂载，填容器内的路径。[OneBot HTTP 上报说明](https://github.com/botuniverse/onebot-11/blob/d4456ee706f9ada9c2dfde56a2bcfc69752600e4/communication/http-post.md)

## 验证与排错

从已登记的账号发送新消息，先检查管理台里的原话，再看平台上的回复。收不到消息时，检查客户端登录状态、动作端口和连接方向。

[来源与权限](/webui/access/) · [消息收发排查](/faq/chat/) · [连接 JSON](/json/platforms/)
