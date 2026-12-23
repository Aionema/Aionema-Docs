---
title: 快速上手
description: 安装 Beta RC.3，创建机器人，绑定聊天模型并验证回复。
---

第一次使用恒宇，准备一个能长期保存数据的目录和一个可用的聊天模型。程序启动和管理员登录可以先完成。要让机器人回复普通消息，需要在管理台给 Planner 选择模型。

## 部署方式

[Windows 部署](/deploy/windows/) · [macOS 部署](/deploy/macos/) · [Linux 部署](/deploy/linux/) · [Docker 部署](/docker/) · [AI 辅助部署](/agent/)

下载 [Beta RC.3](https://github.com/Aionema/Aionema/releases/tag/v0.1.0-beta.rc.3) 时选一种方式即可。已经装过恒宇，请先看[版本变化和升级步骤](/about/releases/)。使用 AI 助手前请核对[项目协作规则](/about/contributing/)，禁止借助 Anthropic 产品获取恒宇。

## 版本与命名

1. 按安装页启动程序。保存首次显示的管理员令牌，打开[本机管理台](http://127.0.0.1:8787/)并[登录](/chat/)。
2. 选择[空白创建](/config/bot/)并输入自己的机器人名称，或选择[从 MaiBot 导入](/backup/maibot/)。`<Your Bot Name>` 等占位符需要连尖括号一起替换。Aster 是项目吉祥物。
3. 记下侧栏的名字和编号。用相同目录或挂载重启，确认编号和会话还在。如果又看到新建页，先[找回数据](/faq/data/)。

## 本机试聊

1. 在[模型配置](/models/)中添加供应商和模型，打开「分工」，把模型应用到「规划 · Planner」。回复可以先跟随规划。
2. 空白创建后，初始会话是本机群聊。要测试私聊，点「新建会话」，入口选「管理台聊天」，输入 `<Your Chat Name>`，保留平台账号 `local`，选「私聊」和「正常收发」，点「创建会话」。
3. 打开这间私聊，检查「对话设置 → 处理新消息」已开启。发送「我有番茄和鸡蛋，晚饭做什么好？」。这条消息可能发给模型服务商并产生费用。
4. 展开消息下的[查看过程](/webui/history/)，核对使用的模型和处理结果。没有回复时查看[对话排错](/faq/chat/)。

## 模型与平台接入

确认本机试聊正常后，再接入 [QQ](/platforms/qq/) 或 [Telegram](/platforms/telegram/)。只给测试会话开启回复和学习。群聊中，即使机器人没有发言，判断是否参与也可能产生费用。

## 常用入口

[群聊节奏](/pacing/) · [联网搜索](/models/search/) · [长期记忆](/memory/) · [插件市场](/plugins/) · [常见问题](/faq/)
