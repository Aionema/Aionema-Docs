---
title: Docker installation
description: Configure persistent storage, create the bot and verify a Docker Compose restart.
---

Use a **host folder** to put your data on a particular disk. Use a **named volume** to let Docker manage the storage. In either case the container writes to `/data`.

## Environment and project directory

Start Docker with Compose and install Git. The first two commands should show the server and Compose versions. This guide pins the same alpha.24 version as the [desktop guide](/en/deploy/).

```sh
docker version
docker compose version
git clone --branch v0.1.0-alpha.24 --depth 1 https://github.com/Aionema/Aionema.git "<Your Program Directory>"
cd "<Your Program Directory>"
```

Create a plain text file called `.env` next to `compose.yaml`. Start the project name with a lowercase letter and use lowercase letters, digits and hyphens. Check `docker compose ls -a` for conflicts. Replace 8787 if the port is taken.

```dotenv
COMPOSE_PROJECT_NAME=<your-project-name>
AIONEMA_PORT=8787
```

Keep this file and run the remaining commands in this directory. Changing the project name can select a different volume.

## Bind mounts and named volumes

**Host folder.** Create an empty, dedicated folder. Save this as `compose.override.yaml` next to `compose.yaml`. Replace `source` with the absolute path. Windows paths can use forward slashes. Keep `target: /data`.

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

The container runs as user and group `10001:10001`. On Linux, grant this user write access to that specific directory. In Docker Desktop, allow access to the drive. A missing folder will stop startup so you can check the spelling.

**Named volume.** Keep the supplied `life-data:/data` and skip the override file. Record your project and volume names for backups.

## Storage checks and initialization

Before adding credentials, run `docker compose config`. Check that the only mount targeting `/data` has the source you selected and the host port binds to `127.0.0.1`. Then run the following.

```sh
docker compose config --quiet
docker compose build aionema
docker compose run --rm --no-deps --entrypoint sh aionema -c 'test -w /data && test ! -e /data/life.db && test ! -e /data/console.db && echo READY'
```

Continue when you see `READY`. Otherwise check the mount and permissions. If `life.db` or `console.db` exists, [locate the original installation](/en/faq/data/) first.

On the **local Beta RC with its matching Compose file**, you can proceed to [startup and persistence checks](#startup-and-persistence-checks) and [name your bot at sign-in](/en/chat/#administrator-sign-in). The file method below works with the alpha.24 release in this guide.

Use the [name form](/en/deploy/#bot-name-and-data-directory) to save `birth.json` on your computer. Replace the placeholder below with the **full path including the filename**. This one-time command reads your file and writes the name to persistent storage.

```sh
docker compose run --rm --no-deps -v "<Your Absolute Path to birth.json>:/tmp/birth.json:ro" --entrypoint aionema-import aionema init /data/life.db /tmp/birth.json
```

## Startup and persistence checks

On alpha.24, check for a `life` ID and `staged` after initialization. Start the service with these commands.

```sh
docker compose up -d
docker compose ps
docker compose exec -T aionema aionema health
docker compose logs aionema
```

Wait for `Aionema is ready`. Copy the first administrator token from your private terminal and sign in to the [local console](http://127.0.0.1:8787/). Use your chosen port. Keep the logs private because they contain the token.

[Try the sample conversation](/en/start/), then run these checks. Look for your selected source, `/data` and `true` in the mount details. After restarting, check the same name, ID and messages.

```sh
docker inspect --format '{{range .Mounts}}{{println .Type .Source .Destination .RW}}{{end}}' "$(docker compose ps -q aionema)"
docker compose restart aionema
docker compose exec -T aionema aionema health
```

Use `docker compose stop` and `docker compose start` for everyday use. After changing connection settings in `.env`, run `docker compose up -d`. The `down -v` option removes project volumes. [Back up](/en/backup/) before changing versions.

[Docker mounts](https://docs.docker.com/reference/compose-file/services/#volumes) · [Run a one-off command](https://docs.docker.com/reference/cli/docker/compose/run/)

[Console sign-in](/en/chat/) · [Storage troubleshooting](/en/faq/data/)
