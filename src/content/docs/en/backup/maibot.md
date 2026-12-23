---
title: MaiBot imports
description: Preview a WebUI v1 ZIP, create a Life or map records to existing chats, then check original messages and attachments.
---

Use the original **WebUI v1 ZIP** from MaiBot’s data manager. RC.3 reads the archive in stages for both new and existing bots. There is no fixed cap on total ZIP size, database size or message count. Allow space for temporary files, extracted media and the new database. For large uploads, check available memory and any proxy upload limit or timeout.

## Import during initial setup

1. Start with an empty data directory or Docker volume. Leave `AIONEMA_LIFE_NAME` unset and skip `init`. Sign in as the deployer and select **Import from MaiBot**.
2. Select the ZIP. Keep the page open while the console uploads it, restores the database and checks messages and media. If it cannot estimate a total, it shows the current step.
3. Review the persona, groups, direct chats, original media, archive-only entries, pending checks and skipped records. Accept or replace the suggested name with `<Your Bot Name>`. Confirm only after checking the preview. If the 15-minute review expires, select the file again.
4. Choose **Import and create Life**. Wait for replay, writing and indexing to finish. Check the name, ID, separate local chats and media. The active persona becomes the starting profile. Other saved personas go to the studio.

Old messages stay local and are never resent. Set up [models](/en/models/), [platform accounts](/en/platforms/), permissions and plugins separately. The import does not carry over credentials, model assignments or plugin programs.

## Import into an existing bot

1. [Back up the current bot](/en/backup/). In **Learning → Import files**, select a ZIP or an individual export. Use a stable label such as `<Your Source Name>` for the source installation. Reuse it for future imports from that installation.
2. Map groups and direct chats separately. Keep private records in their corresponding chats. Leave uncertain mappings blank. Review the selected items.
3. Click **Preview import**. Check new entries, duplicates, conflicts, skipped records and any withdrawals that would remove dependent material. The preview runs in an isolated copy. Choose **Back to selection** to revise it, or **Import mapped items** to write to the current bot.

Individual files include persona JSON v1, `bot_config.toml`, expression JSON v1, slang JSON v1/v2 and `.amembundle` v1/v2. The 2 MiB browser file limit applies to these individual files. Use the original ZIP for a full backup.

## Imported history and attachments

Open the chat’s **More actions → Imported history**. Page through the original messages and download available attachments. The importer allows up to 32 MiB per media file. Some large images can only be downloaded. If an original is missing, a thumbnail, description or source record may still be available.

Messages with uncertain receipt remain archived. Use **Learning → Verify imports** to confirm only messages the bot actually received. This confirms delivery, not the truth of a claim. [Import request fields](/en/json/bot/#import-a-maibot-backup)

## Command line

For a new installation, run the preview first in the extracted program folder. Review it before running the second command. Choose a fresh directory. On Windows, use `.\aionema-import.exe`.

```sh
./aionema-import maibot-preview "<Your Backup>.zip"
./aionema-import maibot-create "<Your Backup>.zip" "<Your New Data Directory>" "<Your Bot Name>"
```

Point `AIONEMA_DATA` at the new folder before [starting Aionema](/en/deploy/). Keep the original ZIP until you have checked the new archive.
