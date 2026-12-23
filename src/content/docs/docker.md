---
title: Docker 部署
description: 用官方镜像启动恒宇，确认 /data 挂载、管理员登录和 RC.2 升级方法。
---

已有 RC.2 实例请直接看[升级步骤](#从-rc2-升级)。新安装需要 Docker 和 Compose，运行 `docker compose version` 确认可用。

## 环境与项目目录

1. 在 [RC.3 下载页](https://github.com/Aionema/Aionema/releases/tag/v0.1.0-beta.rc.3) 的 **Assets** 下载 `compose.release.yaml` 和 `SHA256SUMS`，核对同名文件的 SHA-256。将配置单独放入新目录，**改名为 `compose.yaml`**。以下新装命令都在这个目录运行。若保留原名，命令中的 `docker compose` 要写成 `docker compose -f compose.release.yaml`。
2. 配置默认使用 `ghcr.io/aionema/aionema:v0.1.0-beta.rc.3`。无法直接拉取时，按 Docker 主机架构下载同版 `docker-linux-amd64.tar.gz` 或 `docker-linux-arm64.tar.gz` 结尾的镜像包，校验后运行 `docker load -i "<Your Image Archive>"`。确认输出标签与配置一致。
3. 管理台默认只在本机 `127.0.0.1:8787` 开放。要换端口，在同目录的 `.env` 写 `AIONEMA_PORT=<Your Port>`。保留首次登录命名或导入的选择时，检查 `.env` 和当前终端都未设置 `AIONEMA_LIFE_NAME`。

## 数据目录与命名卷

- **命名卷**。保留 `life-data:/data`，记下项目名 `aionema-beta-rc3` 和实际卷名。如果同名项目已存在，先检查原实例。独立部署请在 `.env` 中单独指定 `COMPOSE_PROJECT_NAME=<Your Project Name>`。
- **自选目录**。先在 Docker 所在机器创建专用空目录。将 `services → aionema` 下的 `volumes` 段替换成下面内容，填绝对路径。容器用户 `10001:10001` 需要读写权限，Docker Desktop 还需要允许访问这块盘。

```yaml
    volumes:
      - type: bind
        source: "<Your Absolute Host Directory>"
        target: /data
        bind:
          create_host_path: false
```

## 挂载检查与初始化

仅新装时执行。看见 `READY` 表示目录可写且未发现两个数据库文件。若检查失败，先查权限和[原有数据](/faq/data/)。

```sh
docker compose config --quiet
docker compose run --rm --no-deps --entrypoint sh aionema -c 'test -w /data && test ! -e /data/life.db && test ! -e /data/console.db && echo READY'
```

## 启动与持久化验证

```sh
docker compose up -d
docker compose ps
docker compose exec -T aionema aionema health
docker inspect --format '{{range .Mounts}}{{println .Type .Name .Source .Destination .RW}}{{end}}' "$(docker compose ps -q aionema)"
```

核对输出中挂载的来源、`/data` 和 `true`。在自己的终端执行 `docker compose logs aionema` 获取首次管理员令牌，日志请勿转发。[登录管理台](/chat/)完成命名或导入。执行 `docker compose restart aionema` 后核对名称、编号和原会话，再[配置模型](/models/)。

平时用 `docker compose stop` 停止、`docker compose start` 继续。修改环境配置后用 `docker compose up -d`。`down -v` 会删除项目的命名卷。

## 从 RC.2 升级

RC.2 如果使用原版 `compose.release.yaml`，先在原目录运行下面的停止命令，**停妥后再替换文件**。若当时修改过项目名、配置文件名或使用了额外配置，请沿用原启动参数。

```sh
docker compose -p aionema-beta-rc2 -f compose.release.yaml stop
```

[备份完整数据卷和旧配置](/backup/#完整备份)。新版默认项目名变了。以前使用 RC.2 默认卷时，在原项目目录放入新版 `compose.release.yaml`，保留原 `.env` 和项目名，按下方启动。自定义项目请替换 `-p` 后的名字，恢复原挂载、端口和所有额外的 `-f` 文件，再执行命令。

```sh
docker compose -p aionema-beta-rc2 -f compose.release.yaml config --quiet
docker compose -p aionema-beta-rc2 -f compose.release.yaml up -d
docker compose -p aionema-beta-rc2 -f compose.release.yaml exec -T aionema aionema health
```

后续管理沿用相同参数。若出现首次命名页，先停止并核对卷名与挂载，保留原数据。
