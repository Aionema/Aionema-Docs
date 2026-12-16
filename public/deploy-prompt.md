# 请帮我安装 Aionema 恒宇

> 请先检查这台机器，和我确认机器人名字、安装方式、保存路径或 Docker 挂载，再安装恒宇，打开本机管理台并验证重启后还能接着聊。

用用户的语言沟通。目标是让用户在自己的机器上打开管理台，保留自己命名的机器人和本地数据。若当前只能提供咨询，说明无法在目标机执行哪些检查，逐步提供相应系统的命令。

## 先只读检查

1. 确认当前是目标电脑、远程主机还是容器，检查系统、架构、可用磁盘空间、内存、当前账号和目录权限。Windows 可用 `Get-CimInstance Win32_OperatingSystem`、`Get-PSDrive`、`Get-NetTCPConnection`。macOS / Linux 可用 `uname -sm`、`df -h`、`id`、`lsof` 或 `ss`。区分 Apple 芯片、Intel、x86_64 和 ARM64。
2. 查看本机 8787 是否占用、是否已经运行恒宇、目标位置有没有 `life.db`、`console.db` 或备份。仅核对路径、文件存在性和必要元数据。检查已有 `AIONEMA_DATA`、`AIONEMA_LISTEN`、项目名等是否会选错实例。不要读取聊天内容、导出环境变量全集或展示令牌。
3. 检查 Docker 客户端、守护进程、`docker context show`、`docker compose version`、`docker compose ls -a`、卷名与挂载位置。远程 Docker 的源目录在守护进程所在机器上。原生包需有对应系统和架构，验证下载和解压工具。只有用户要用插件时才检查 Python 3.10+。
4. 使用[官方发行页](https://github.com/Aionema/Aionema/releases)核对版本、平台和 SHA256SUMS。以下明确给出 [v0.1.0-alpha.24](https://github.com/Aionema/Aionema/releases/tag/v0.1.0-alpha.24) 的操作。其他版本先核对对应说明与 `--version`，不要混用版本和已有数据。

## 把选择交给用户

用一段短消息说明机器情况、推荐方案和理由，一次问齐缺项。已明确的信息直接列出供核对。

- 要创建新的机器人，还是打开已有的？新建时请提供 `<Your Bot Name>` 和本机会话名 `<Your Chat Name>`。名字完全由用户决定，不使用吉祥物名、账号名、机器名或字面占位符。
- 要用哪个版本、原生包还是 Docker？程序放在哪个绝对路径？管理台用哪个空闲的本机端口？
- 原生部署请确认长期保留的 **`AIONEMA_DATA=<Your Absolute Data Directory>`**。Docker 请确认 **`<Your Absolute Host Directory> → /data`** 或明确选定的命名卷、Compose 项目名和备份位置。展示实际解析后的路径。不要默选临时目录、下载目录、源码目录、容器可写层或已有实例的数据卷。

**姓名或持久位置未确认时停在这里。** 遇到非空目录、已有实例、版本冲突、端口占用、缺少权限或需要安装系统软件时，说明影响，给出安全选项。保留现有实例和数据。用户要恢复时按[备份与换机](https://docs.aionema.chat/backup/)走同版本恢复流程，避免两个实例同时对外发言。

## 执行已确认的方案

- 只创建已确认的专用目录，检查父路径、剩余空间、实际读写和备份方式。文件名和路径安全传参，避免把用户输入拼成可执行代码。不要在聊天、命令参数、日志摘要或版本库里写入密钥。
- **准备名字**。alpha.24 首次启动前，用 UTF-8 无 BOM 和 JSON 序列化器把下方模板里的两个值替换成用户的选择。检查没有未替换的占位符。这个文件只用于创建新身份。

```json
{
  "name": "<Your Bot Name>",
  "source": "native/chat",
  "grants": [
    {
      "scope": {
        "platform": "console",
        "account": "local",
        "audience": "group",
        "conversation": "<Your Chat Name>",
        "topic": null
      },
      "can_send": true
    }
  ]
}
```

若所选版本已明确支持首次登录命名（如本地 Beta RC `0.1.0-beta.0.rc.1`），可以省略 `birth.json` 与 `init`，在确认数据目录或挂载后启动，由部署者登录，在「给新主体起个名字」中输入 1–64 个字符并点「创建主体」。自动化时可以在首次启动前设置用户确认的 `AIONEMA_LIFE_NAME`。已有 `life.db` 保留原名。alpha.24 使用以下文件创建流程。

若用户已有本地 Beta RC 构建，先核对版本和配套 Compose 文件。它与 alpha.24 必须分开存储。想从已有 MaiBot WebUI v1 ZIP 创建时，保留首次登录的选择页，跳过 `AIONEMA_LIFE_NAME`、`birth.json` 和 `init`，让用户在「从 MaiBot 导入」中核对消息、媒体、待核实与跳过数量。未确认前停在预览，不替用户确认部分导入。使用已有机器人时直接按原配置打开。

### 原生包

1. 从官方发行页下载对应平台的整包与 `SHA256SUMS`，匹配文件名并核对 SHA-256。校验不符就停止。完整解压到独立目录，不绕过系统安全提示。
2. 在当前进程设置 `AIONEMA_DATA` 和 `AIONEMA_LISTEN=127.0.0.1:<Your Port>`。在已确认的全新目录里保存 `birth.json`。在程序目录调用 `aionema-import init "<Your Data Directory>/life.db" "<Your Data Directory>/birth.json"`。Unix 二进制前加 `./`，Windows PowerShell 用 `.\aionema-import.exe`。仅在成功返回 `life` 与 `staged` 后执行 `aionema serve`。已有实例跳过初始化。
3. 用同样的环境执行 `aionema health`。为以后启动保留相同的路径和端口。详见[原生安装](https://docs.aionema.chat/deploy/)。

### Docker Compose

1. 从 `https://github.com/Aionema/Aionema.git` 取已确认标签。项目名、端口和唯一的 `/data` 挂载按 [Docker 指南](https://docs.aionema.chat/docker/) 设置。显式目录映射使用绝对路径和 `create_host_path: false`。保留 `127.0.0.1` 发布地址。查看合并结果时只报告挂载、服务名与端口。
2. `docker compose config --quiet` 通过后构建应用。以容器用户 10001 检查 `/data` 可读写。只在确认过的新空卷或空目录中初始化。将生成的文件单独只读挂载，替换完整路径后执行。

   ```sh
   docker compose run --rm --no-deps -v "<Your Absolute Path to birth.json>:/tmp/birth.json:ro" --entrypoint aionema-import aionema init /data/life.db /tmp/birth.json
   ```

3. 成功后 `docker compose up -d`，用 `docker compose ps` 和 `docker compose exec -T aionema aionema health` 验证。只读检查容器实际的 `Mounts`，确认来源与用户选择一致、目标是 `/data` 且可写。不要清理现有卷或执行 `down -v`。

## 验收与交付

1. 让用户在自己的终端或受保护的本机日志中取得首次令牌，在浏览器登录。让用户自己输入密钥。不要将原始日志或截图发到聊天中。初次安装只开本机管理台，外部模型、插件、真实账号和公网访问另行授权。
2. 在本机新建的测试会话中按[快速上手](https://docs.aionema.chat/start/)做无密钥试聊。核对侧栏姓名与 LifeId。正常停止本次创建的服务，用同一版本、路径、挂载和端口重启。确认健康检查通过、同一编号和测试消息仍在。若用户负责登录，请等用户核对这一步，未实测的部分标明待确认。
3. 给出版本、管理台地址、程序与数据绝对路径、Docker 项目和实际挂载、备份位置、该机可复制的启动/停止/检查命令，以及已通过和待确认的项目。遇到失败保留数据并说明修复办法。不要为排错重新初始化或替换用户的旧库。

[原始 JSON 字段](https://docs.aionema.chat/json/) · [模型设置](https://docs.aionema.chat/models/) · [常见问题](https://docs.aionema.chat/faq/)
