---
title: Back up, move or import
description: Keep a full backup, move one bot in a life archive or bring in selected records from another installation.
---

## Choose the right method

| Goal | Use |
| --- | --- |
| Keep the local installation and its settings | Stop the server and back up the entire directory or Docker volume |
| Take a bot and its memories to another machine | Download a `.lifebundle` in Life archive |
| Import selected records and terms | Open Import files in Learning |

Record the version, name, `LifeId` and storage location first. For previews, move between **the same version**. Try a newer version in a separate directory and keep the original program.

**Trying the Beta RC after alpha.24?** Use a fresh directory or a separate Docker volume. The new build cannot reuse the old database directly. Retained plugin data is for [reinstalling on the same machine](/en/plugins/#restore-data-when-reinstalling). Make a separate backup before moving.

## Back up local settings

1. Press **Ctrl+C** or run `docker compose stop`. Confirm that nothing is writing to the directory.
2. Copy the full `AIONEMA_DATA` directory, including `life.db`, `console.db` and everything alongside them. For a Docker bind mount, back up the host folder. For a named volume, export the verified volume with a volume backup tool.
3. Save your startup settings, Compose files and private configuration separately. Protect the backup because it can contain service credentials.
4. Keep the original and restore a copy to the chosen location. Start the same version with the correct mount and check the name, ID and latest message.

## Move in the console

1. Open **Life archive** in the sidebar (`#/life-archive` on Beta RC), then **Download current life → Download .lifebundle**. To continue [Ethos5M](/en/ethos/), include continuity information. The default is v1. A selected export with eligible observations uses v2. The archive is readable, so transfer and store it privately.
2. Open **Life archive** in the same version on the destination. Select the file and choose **Restore locally**. Check the ID, path and snapshot time. If the console is running a different bot, the copy usually goes under `recovered/<LifeId>/`. The original window still belongs to the other bot.
3. Stop external messaging on the old machine. [Start the restored directory](/en/deploy/). For Docker, [mount the recovered directory](/en/docker/) at `/data` and skip initialization. Review the history, reconnect the model and platform, then review chat permissions, plugins and grants.
4. For personality continuity, use **Models → Personality & memory** on Beta RC or **Models → Persistent personality → Enable Ethos5M** on alpha.24. Verify the version and observation count. Select continuation and authorize it. Starting fresh discards pending continuity for this copy.

Restoring leaves the old machine running. Only one instance with this ID should send to platforms. If you see `preserved`, local records were kept. Check timestamps and history before proceeding.

The browser accepts up to 32 MiB compressed and 64 MiB expanded. For larger files, inspect and restore to a new directory from the program folder. On Windows replace `./aionema-import` with `.\aionema-import.exe`.

```sh
./aionema-import life-inspect "<Your Archive>.lifebundle"
./aionema-import life-restore "<Your Archive>.lifebundle" "<Your New Data Directory>"
```

## Beta RC import MaiBot at first sign-in

Use an empty data directory. Leave `AIONEMA_LIFE_NAME` unset and skip `init` so the first-run import choice stays available.

1. Sign in as the deployer, select **Import from MaiBot** and choose the unmodified **WebUI v1 ZIP** exported from MaiBot’s data manager.
2. For large backups, allow 6 GiB of temporary space on the server. Limits are 4 GiB for the ZIP, 2 GiB for the database, and 8 GiB and 100,000 entries when expanded. Review the actual scan count. The importer prioritizes up to 10,000 recent messages.
3. Review the persona, groups, direct chats, usable and archived records, pending checks, skipped entries and omitted media. Partial imports include only the listed messages and persona. Older messages and their derived records stay in the original backup.
4. Choose `<Your Bot Name>`. Within 15 minutes select **Import and create Life** or **Create with partial import**. Select the file again if the preview expires. Creation happens only after confirmation.
5. Groups and private chats stay separate as local conversations. Messages awaiting verification remain archived until an administrator confirms receipt. Set up accounts, keys, plugins and permissions separately, then [connect a platform](/en/platforms/#beta-rc-connect-an-account).

## Bring in MaiBot records

For an existing bot use **Learning → Import files**. The following limits apply to that screen. Supported formats include persona JSON v1, `bot_config.toml`, expression JSON v1, slang JSON v1/v2, `.amembundle` v1/v2 and WebUI backup ZIP v1. The browser accepts up to 2 MiB and 2,000 records at once.

1. Choose an authorized export. Give the source a stable label, `<Your Source Name>`, and reuse it for later imports from the same installation.
2. Match each group and direct chat to its destination. Leave uncertain matches empty. Keep private records in their corresponding private chats.
3. Expand the selection and preview the import. Check new, archive-only, duplicate and conflicting counts before confirming.
4. Verify the sources under Learning. In **Verify imports**, records with uncertain receipt stay archived until you can establish they arrived. Verifying receipt leaves the accuracy of the statement open.
