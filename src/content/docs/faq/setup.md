---
title: 部署与登录
description: 检查端口、管理台访问、管理员令牌和首次启动状态。
---

## 管理台无法访问

1. 看终端还有没有在运行。用同一个 `AIONEMA_LISTEN` 执行 `./aionema health`，Windows 用 `.\aionema.exe health`。Docker 看 `docker compose ps` 和 `docker compose exec -T aionema aionema health`。
2. 本机用启动时给出的地址和端口。`127.0.0.1` 指你正用的电脑。装在服务器上时，通过自己的安全连接转发端口，例如 `ssh -N -L 8787:127.0.0.1:8787 <Your User>@<Your Server>`，再用本机浏览器打开。
3. 端口占用时，原生包换 `AIONEMA_LISTEN`，Docker 换 `AIONEMA_PORT`。先核对占用者，原有机器人可以直接打开。

## 找不到管理员令牌

首次创建管理账号时，终端只显示一次令牌。如果首次启动前自己设置了 `AIONEMA_ADMIN_TOKEN`，用当时设置的值，至少 24 个字符。Docker 可在本机查看 `docker compose logs aionema`。已有账号重启不会重新发令牌。

有部署机权限时，可按[单独签发管理员令牌](/webui/settings/)的步骤添加普通管理员。普通管理员不能替代部署者执行专属授权。先保留数据和原账号，再找原来的令牌或受保护的备份。

## 重启后出现首次创建页

先停止当前进程，保留原来的文件。核对 `AIONEMA_DATA`、启动版本和 Docker 项目名。确认打开的是原目录后再启动，跳过 `init`。

[部署概览](/deploy/) · [找回数据](/faq/data/) · [登录与首页](/chat/)
