---
title: Installation and login
description: Check the port, Web UI access, first startup and administrator credentials.
---

## Console unavailable

1. Check that the terminal is still running. With the same `AIONEMA_LISTEN`, run `./aionema health` or `.\aionema.exe health` on Windows. For Docker check `docker compose ps` and `docker compose exec -T aionema aionema health`.
2. Use the printed address and port. `127.0.0.1` is the computer you are using. For a server, forward the port over your private connection, for example `ssh -N -L 8787:127.0.0.1:8787 <Your User>@<Your Server>`, then open the local address.
3. For a busy port, change `AIONEMA_LISTEN` on a native install or `AIONEMA_PORT` in Docker. Check whether the existing service is already your bot.

## Missing administrator token

The first startup prints the generated token once. If you provided `AIONEMA_ADMIN_TOKEN` initially, use that original value of at least 24 characters. For Docker check `docker compose logs aionema` privately. Restarting keeps existing credentials.

If you administer the machine, [issue a separate administrator token](/en/webui/settings/). Ordinary administrators lack deployer-only permissions. Preserve the installation and look for the original token or protected backup.

## First-run screen after restart

Stop the new process and preserve the original files. Check `AIONEMA_DATA`, the version and the Docker project name before starting with the existing directory. Skip `init`.

[Deployment overview](/en/deploy/) · [Locate data](/en/faq/data/) · [Console sign-in](/en/chat/)
