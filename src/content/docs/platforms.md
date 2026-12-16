---
title: 接入概览
description: 比较 QQ 和 Telegram 的连接方式，登记账号和会话，检查收发权限。
---

先在[管理台](/chat/)验证本机对话和[聊天模型](/models/)。然后按版本和平台选一种连接方式。每个账号只需要一条接收路径。

| 平台 | Beta RC 管理台 | alpha.24 下载包 |
| --- | --- | --- |
| [QQ（OneBot v11）](/platforms/qq/) | 正向 WebSocket，连接 SnowLuma、NapCat 等客户端 | 使用 OneBot HTTP 动作和事件上报 |
| [Telegram](/platforms/telegram/) | 长轮询，由恒宇定期获取新消息 | Webhook，需要公开的 HTTPS 回调地址 |

## Beta RC 适配器

用部署者令牌登录，点「适配器」。每个平台一次连接一个账号。先测试连接并核对机器人账号，再选择允许收发的会话。令牌留在这台机器上，变更服务地址时需要重填。

## 会话登记与授权

在测试私聊发一句话，回到「会话接入」查看待添加的会话编号。未登记的会话只列出编号，不把原文写入记忆。点「添加会话」，核对群聊或私聊、账号和话题，先选「只收消息」。**登记后再发一条新消息**，确认目标无误，再去[来源与用量](/webui/access/)改为「正常收发」。

需要暂时断开时点「停用」，设置会保留。想使用已保存的参数，点「重新连接」。移除管理台配置后，如果启动环境仍有该平台的旧配置，会改用旧配置。[对照连接 JSON](/json/platforms/#适配器连接)

## alpha.24 环境变量

以下是 **alpha.24 下载包**的 HTTP 回调方式。已经在 Beta RC 使用正向连接或长轮询的账号可以直接看[收发排查](/platforms/#收发验证与排错)。

只设置你选用的平台。在对应平台的教程中复制配置，保留变量名，等号右边换成自己的值。密钥只放在自己的设备或服务器上。

- **Docker**。在 `compose.yaml` 旁原有的 `.env` 里追加对应平台的几行，保存后运行 `docker compose up -d`。保留原来的项目名、端口和挂载。不要公开这个文件。
- **Windows**。在启动恒宇的 PowerShell 窗口里设置，写法如 `$env:AIONEMA_ONEBOT_SELF_ID = "<Your Bot QQ Number>"`。密钥可用 `$env:AIONEMA_ONEBOT_SECRET = Read-Host -MaskInput`（[PowerShell 7.1+](https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/read-host#-maskinput)）输入。
- **macOS / Linux**。在启动终端中按 `export AIONEMA_ONEBOT_SELF_ID="<Your Bot QQ Number>"` 的写法设置普通字段。密钥用系统的私密环境设置传入。若使用 Bash，可用 `read -rs AIONEMA_ONEBOT_SECRET && export AIONEMA_ONEBOT_SECRET`，输入后回车。

原生包需要在同一终端用原来的 `AIONEMA_DATA` 和端口[重启](/deploy/)。直接打开程序不会自动读旁边的 `.env` 文件。接入状态可在「平台接入」检查。[核对登记会话和收发权限的 JSON](/json/platforms/#平台会话与权限)

## 收发验证与排错

在 Beta RC 的「适配器」或 alpha.24 的「平台接入」确认账号后，还要看一条新消息能否出现。没有原话，先查回调地址、签名、账号和会话 ID。有原话，Beta RC 看「模型 → 分工」的规划模型是否已应用，alpha.24 检查「模型服务 → 规划与回答」是否已经绑定。未绑定时，平台普通消息只收件并按设置在本机学习。

**Beta RC** 可以先用「只收消息」检查目标，再到[来源与用量](/webui/access/)切换「正常收发」。alpha.24 登记会话后即可按现有模型设置处理消息，先用测试私聊。遇到「投递待确认」先看平台有没有收到，避免重复发送。
