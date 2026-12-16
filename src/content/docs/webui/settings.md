---
title: 界面与管理员
description: 调整语言、字号、配色和布局，管理独立登录令牌。
---

## 语言与外观

Beta RC 在侧栏底部点「WebUI 配置」进入独立页面 `#/preferences`，生命档案的地址是 `#/life-archive`。这里还能选字体、正文大小和间距。看长对话时可试试「较大」和「舒展」，想多看几行就选「紧凑」。先看预览，满意后点「保存」。「取消」回到上次保存的外观，切换语言会刷新页面。

alpha.24 从登录页右上角或侧栏打开「语言与外观」。选简体中文或 English，选择浅色、深色或跟随系统。调整强调色、背景和侧栏后可以先看预览，满意再保存。设置留在这个浏览器。聊天原文和自己起的名字保持原样。

## 管理员令牌

给可信任的管理员单独签发令牌。先确认终端里的 `AIONEMA_DATA` 指向原来的目录，再在程序目录运行。Windows 使用 `.\aionema.exe`，Docker 用 `docker compose exec aionema aionema` 替换 `./aionema`。

```sh
./aionema admin add "<Your Admin Name>"
```

新增管理员的令牌只显示一次。离开团队时可运行 `./aionema admin revoke "<Your Admin Name>"`，对应的已登录会话也会失效。部署者保管自己的原令牌。

[登录与首页](/chat/) · [登录排错](/faq/setup/)
