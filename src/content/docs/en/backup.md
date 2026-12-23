---
title: Backup and recovery
description: Back up storage or a Docker volume, export a life archive and restore it on the same version.
---

## Backup options

| Goal | Use |
| --- | --- |
| Keep the local installation and its settings | Stop the server and back up the entire directory or Docker volume |
| Take a bot and its memories to another machine | Download a `.lifebundle` in Life archive |
| Import selected records and terms | Open Import files in Learning |

Record the version, name, `LifeId` and storage location. Restore a `.lifebundle` with the same version. For [RC.2 → RC.3](/en/about/releases/), stop the old instance, back up the entire installation and keep its original data folder or Docker volume.

**Moving from Alpha?** Use a fresh directory or a separate Docker volume. The new build cannot reuse the old database directly. Retained plugin data is for [reinstalling on the same machine](/en/plugins/manage/#uninstall-and-restore). Make a separate backup before moving.

## Full installation backup

1. Press **Ctrl+C** or run `docker compose stop` with the original project arguments. Confirm that nothing is writing to the directory.
2. Copy the full `AIONEMA_DATA` directory, including `life.db`, `console.db` and everything alongside them. For a Docker bind mount, back up the host folder. For a named volume, export the verified volume with a volume backup tool.
3. Save your startup settings, Compose files and private configuration separately. Protect the backup because it can contain service credentials.
4. Keep the original and restore a copy to the chosen location. Start the same version with the correct mount and check the name, ID and latest message.

## Life archive export and restore

1. Open **Life archive → Backup & restore**, then **Download current life → Download .lifebundle**. To continue [Ethos5M](/en/ethos/), include continuity information. The default is v1. A selected export with eligible observations uses v2. The archive is readable, so transfer and store it privately.
2. Open **Life archive → Backup & restore** in the same version on the destination. Select the file and choose **Restore locally**. Check the ID, path and snapshot time. If the console is running a different bot, the copy usually goes under `recovered/<LifeId>/`. The original window still belongs to the other bot.
3. Stop external messaging on the old machine. [Start the restored directory](/en/deploy/). For Docker, [mount the recovered directory](/en/docker/) at `/data` and skip initialization. Review the history, reconnect the model and platform, then review chat permissions, plugins and grants.
4. For personality continuity, use **Models → Personality & memory → Enable Ethos5M**. Verify the version and observation count. Select continuation and authorize it. Starting fresh discards pending continuity for this copy.

Restoring leaves the old machine running. Only one instance with this ID should send to platforms. If you see `preserved`, local records were kept. Check timestamps and history before proceeding.

For `.lifebundle` files, the browser accepts up to 32 MiB compressed and 64 MiB expanded. [MaiBot ZIP imports](/en/backup/maibot/) use a separate process. For larger files, inspect and restore to a new directory from the program folder. On Windows replace `./aionema-import` with `.\aionema-import.exe`.

```sh
./aionema-import life-inspect "<Your Archive>.lifebundle"
./aionema-import life-restore "<Your Archive>.lifebundle" "<Your New Data Directory>"
```

[Import from MaiBot](/en/backup/maibot/) · [Find data](/en/faq/data/)
