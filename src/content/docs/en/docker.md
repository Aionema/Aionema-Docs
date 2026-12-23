---
title: Docker installation
description: Start the official image, verify the /data mount, sign in and upgrade from RC.2.
---

For an existing RC.2 instance, go to [the upgrade instructions](#upgrade-from-rc2). For a new installation, check Docker and run `docker compose version`.

## Environment and project directory

1. Download `compose.release.yaml` and `SHA256SUMS` from **Assets** on the [RC.3 release](https://github.com/Aionema/Aionema/releases/tag/v0.1.0-beta.rc.3). Verify the file's SHA-256 against its entry. Save it in its own new folder and **rename it to `compose.yaml`**. Run the new installation commands there. If keeping the original name, replace `docker compose` with `docker compose -f compose.release.yaml`.
2. Compose uses `ghcr.io/aionema/aionema:v0.1.0-beta.rc.3`. For offline loading, download the matching image archive ending in `docker-linux-amd64.tar.gz` or `docker-linux-arm64.tar.gz` for your Docker host. Verify its checksum, run `docker load -i "<Your Image Archive>"` and check the loaded tag.
3. The console listens on `127.0.0.1:8787` on the host. To choose another port, set `AIONEMA_PORT=<Your Port>` in a local `.env`. Leave `AIONEMA_LIFE_NAME` unset in both the shell and file to choose a name or import at first sign-in.

## Bind mounts and named volumes

- **Named volume.** Keep `life-data:/data` and record the project name `aionema-beta-rc3` and actual volume name. If that project exists, locate the old instance first. For a separate instance, set `COMPOSE_PROJECT_NAME=<Your Project Name>` in `.env`.
- **Host folder.** Create an empty, persistent directory on the Docker host. Replace the `volumes` block under `services → aionema` with the following, using an absolute path. Container user `10001:10001` needs read and write access. In Docker Desktop, allow access to the drive.

```yaml
    volumes:
      - type: bind
        source: "<Your Absolute Host Directory>"
        target: /data
        bind:
          create_host_path: false
```

## Storage checks and initialization

For new installations only, look for `READY`. This checks write access and the absence of both databases. If it fails, check permissions and [existing data](/en/faq/data/).

```sh
docker compose config --quiet
docker compose run --rm --no-deps --entrypoint sh aionema -c 'test -w /data && test ! -e /data/life.db && test ! -e /data/console.db && echo READY'
```

## Startup and persistence checks

```sh
docker compose up -d
docker compose ps
docker compose exec -T aionema aionema health
docker inspect --format '{{range .Mounts}}{{println .Type .Name .Source .Destination .RW}}{{end}}' "$(docker compose ps -q aionema)"
```

Verify the mount source, `/data` and `true`. Run `docker compose logs aionema` privately to find the first administrator token. Keep the logs private. [Sign in](/en/chat/) and name the bot or import a backup. Run `docker compose restart aionema` and check the same name, ID and chats before [setting up a model](/en/models/).

Use `docker compose stop` and `docker compose start` for everyday use. After changing environment settings, run `docker compose up -d`. The `down -v` command removes project volumes.

## Upgrade from RC.2

If RC.2 used the unmodified `compose.release.yaml`, stop it in the original directory **before replacing the file**. For a custom project, keep the same project name, file names and overrides used at startup.

```sh
docker compose -p aionema-beta-rc2 -f compose.release.yaml stop
```

[Back up the full volume and old configuration](/en/backup/#full-installation-backup). RC.3 changes the default project name. For the default RC.2 volume, place the new `compose.release.yaml` in the original directory and keep the original `.env` and project name as shown below. For custom projects, substitute the old name after `-p` and restore your original mount, port and any additional `-f` files before starting.

```sh
docker compose -p aionema-beta-rc2 -f compose.release.yaml config --quiet
docker compose -p aionema-beta-rc2 -f compose.release.yaml up -d
docker compose -p aionema-beta-rc2 -f compose.release.yaml exec -T aionema aionema health
```

Keep using those project and file arguments. If prompted to name a new Life, stop and check the original volume and mount.
