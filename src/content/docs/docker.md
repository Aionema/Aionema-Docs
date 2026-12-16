---
title: Docker 部署
description: 用 Docker Compose 配置持久化存储，创建机器人并验证重启。
---

要换电脑或把聊天记录放到另一块盘，选**指定文件夹**。希望 Docker 替你管存储，选**命名卷**。两种方式在容器里都写到 `/data`。

## 环境与项目目录

安装 Git 和带 Compose 的 Docker，启动 Docker。在终端依次运行。前两行应能看到服务端和 Compose 的版本。这里固定使用和[电脑安装](/deploy/)相同的 alpha.24。

```sh
docker version
docker compose version
git clone --branch v0.1.0-alpha.24 --depth 1 https://github.com/Aionema/Aionema.git "<Your Program Directory>"
cd "<Your Program Directory>"
```

在 `compose.yaml` 旁新建名为 `.env` 的纯文本文件。项目名用小写英文字母开头，后面可用数字和短横线。用 `docker compose ls -a` 确认与其他项目不同。`8787` 被占用就换个空闲端口。

```dotenv
COMPOSE_PROJECT_NAME=<your-project-name>
AIONEMA_PORT=8787
```

下面都在这个目录运行。请保留 `.env`。改项目名会影响 Docker 寻找原来的卷。

## 数据目录与命名卷

**指定文件夹**。在电脑上建一个独立的空文件夹。在 `compose.yaml` 旁新建 `compose.override.yaml`，把 `source` 换成实际的绝对路径。Windows 路径可以用正斜杠。保留 `target: /data`。

```yaml
services:
  aionema:
    volumes:
      - type: bind
        source: "<Your Absolute Data Directory>"
        target: /data
        bind:
          create_host_path: false
```

容器以用户和组 `10001:10001` 运行。Linux 上要授予它在这个专用目录中创建和修改文件的权限。Docker Desktop 需要允许访问这块盘。找不到目录时，上面的配置会停止启动，便于你检查拼写。

**命名卷**。保留仓库自带的 `life-data:/data`，跳过上面的覆盖文件。记录项目名和实际卷名，备份时要用。

## 挂载检查与初始化

首次安装时，在没有填任何密钥的情况下运行 `docker compose config`，检查 `aionema` 下只有一条以 `/data` 为目标的挂载，来源正是你选的目录或卷，发布端口绑定 `127.0.0.1`。随后执行下面三行。

```sh
docker compose config --quiet
docker compose build aionema
docker compose run --rm --no-deps --entrypoint sh aionema -c 'test -w /data && test ! -e /data/life.db && test ! -e /data/console.db && echo READY'
```

看到 `READY` 再继续。没看到时先确认挂载和写权限。如果已有 `life.db` 或 `console.db`，先[恢复原实例](/faq/data/)，不要覆盖。

使用**本地 Beta RC 及其配套 Compose 文件**时，在本机的候选版目录执行上面的存储检查，确认是空目录后可以直接按[启动与持久化验证](#启动与持久化验证)操作，再[登录管理台](/chat/#管理员登录)。下方预先写入名字的方法适用于本页下载的 alpha.24。

用[名称设置表单](/deploy/#机器人名称与数据目录)生成 `birth.json`，放在自己电脑上能找到的位置。下面的变量要换成**包括文件名的完整路径**。命令让容器只读打开这个文件，把名字写进持久目录。只执行一次。

```sh
docker compose run --rm --no-deps -v "<Your Absolute Path to birth.json>:/tmp/birth.json:ro" --entrypoint aionema-import aionema init /data/life.db /tmp/birth.json
```

## 启动与持久化验证

alpha.24 初始化成功时会返回 `life` 编号与 `staged`。确认后启动服务。

```sh
docker compose up -d
docker compose ps
docker compose exec -T aionema aionema health
docker compose logs aionema
```

看到 `Aionema is ready` 后，复制日志中的首次管理员令牌，打开 [本机管理台](http://127.0.0.1:8787/) 登录。如果换了端口，网址也要改。日志含令牌，只在自己的终端查看。

[本机试聊](/start/)，然后执行下列命令。第一行输出应有选定的来源、`/data` 和 `true`。重启后确认侧栏里的名字、编号以及刚才的消息都还在。

```sh
docker inspect --format '{{range .Mounts}}{{println .Type .Source .Destination .RW}}{{end}}' "$(docker compose ps -q aionema)"
docker compose restart aionema
docker compose exec -T aionema aionema health
```

平时用 `docker compose stop` 停止、`docker compose start` 继续。修改 `.env` 中的接入设置后用 `docker compose up -d` 让新值生效。`down -v` 会删除项目的命名卷。换版本前先[备份](/backup/)。

[Docker 挂载说明](https://docs.docker.com/reference/compose-file/services/#volumes) · [单次运行命令](https://docs.docker.com/reference/cli/docker/compose/run/)

[登录与首页](/chat/) · [存储与备份排错](/faq/data/)
