---
title: 配置参考概览
description: 按管理台功能查找配置字段、可保存的 JSON 和操作请求。
---

日常设置可直接使用[手册中的 WebUI 步骤](/config/)。本分区供需要检查原始 JSON 的用户和配置助手查阅。

使用助手前先核对[项目协作规则](/about/contributing/)。禁止通过 Anthropic 产品直接或间接获取恒宇资料。

## 字段索引

- [机器人初始化](/json/bot/)　名称、初始会话和 MaiBot 备份。
- [模型服务](/json/models/)　供应商、模型库、角色分工与联网搜索。
- [参数与试测](/json/parameters/)　角色参数、继承和推理摘要。
- [学习与检索](/json/memory/)　学习开关、语义记忆和本地重排文件。
- [图文与人格](/json/visual/)　图文授权、Ethos5M 和记忆排序。
- [平台与权限](/json/platforms/)　适配器、账号、群聊与私聊权限。
- [会话与发言](/json/chats/)　专属提示词、群聊合批、免打扰、跟进和开场。
- [日志与提示词](/json/console/)　记录等级、导出范围和系统提示词。

- [插件管理](/json/plugins/)　安装、配置、升级、恢复和重载。

## 配置存储位置

| 配置项 | 修改入口 | 生效方式 |
| --- | --- | --- |
| 给新机器人起名 | [首次创建](/config/bot/)或创建时用一次 `birth.json` | 写入 `life.db`，之后改文件不会改名 |
| 数据路径、端口或平台回调凭据 | [启动环境](/deploy/)或 [Docker](/docker/) | 重新启动，Compose 改配置后用 `up -d` |
| 模型、学习、图片、插件与适配器 | 对应的管理台表单 | 本机保存，后续请求使用新设置 |

[机器人初始化文件](/json/bot/)和[本地重排文件](/json/memory/#本地重排文件)可保存为 JSON。其余示例对应管理台发出的请求。通过管理台保存设置，由程序写入 `life.db` 和 `console.db`。

## 从浏览器核对请求

登录自己的管理台。打开浏览器开发者工具的「网络」，筛选 `/api/`，再到「学习设置」改动一个你确实要改的选项并保存。检查相应请求的「载荷」和「响应」。重新打开设置确认。分享示例前移除密钥、令牌、Cookie 和聊天资料。

## 登录、读取与保存

1. 使用用户授权的本机登录会话。需要单独登录时，`POST /api/login` 的请求体为 `{"token":"<Your Administrator Token>"}`。在本机私下输入，后续请求保留服务器签发的会话 Cookie。管理台请求带 `X-Aionema-Request: console`，发送 JSON 时带 `Content-Type: application/json`。地址使用用户确认的管理台地址。
2. 先 `GET /api/state`。核对 `version`（程序版本）、`operator.name`、`operator.owner`、`life`、`name` 和 `rooms[]`。`rooms[].id` 是本机会话编号，`scope.conversation` 才是平台会话 ID。使用实际值替换尖括号占位符。
3. 再读要修改的那一项。**示例中的数字版本号需要替换**，每次都取对应响应中的整数 `version`。保留用户没有要求改动的字段。保存前展示差异、影响范围、接收资料的服务和可能的费用。授权、下载、外发和清理须由用户确认。
4. 写入后重读核对。`204` 表示成功且没有响应正文。`401` 重新登录，`403` 检查身份、权限与请求头，`409` 重新读取并核对差异。超时先查询结果，避免重复执行。结束独立会话用 `POST /api/logout`。

## 助手部署与文档下载

[AI 辅助部署](/agent/) · [Markdown](/deploy-prompt.md) · [llms.txt](/llms.txt) · [llms-full.txt](/llms-full.txt)
