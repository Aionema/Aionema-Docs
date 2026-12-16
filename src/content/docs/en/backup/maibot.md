---
title: MaiBot imports
description: Choose between first-run ZIP import and importing selected data into an existing bot.
---

Use the Beta RC setup screen for a full ZIP before creating a bot. For an existing bot, choose individual records in Learning. The size limits differ.

## Import during initial setup

Use an empty data directory. Leave `AIONEMA_LIFE_NAME` unset and skip `init` so the first-run import choice stays available.

1. Sign in as the deployer, select **Import from MaiBot** and choose the unmodified **WebUI v1 ZIP** exported from MaiBot’s data manager.
2. For large backups, allow 6 GiB of temporary space on the server. Limits are 4 GiB for the ZIP, 2 GiB for the database, and 8 GiB and 100,000 entries when expanded. Review the actual scan count. The importer prioritizes up to 10,000 recent messages.
3. Review the persona, groups, direct chats, usable and archived records, pending checks, skipped entries and omitted media. Partial imports include only the listed messages and persona. Older messages and their derived records stay in the original backup.
4. Choose `<Your Bot Name>`. Within 15 minutes select **Import and create Life** or **Create with partial import**. Select the file again if the preview expires. Creation happens only after confirmation.
5. Groups and private chats stay separate as local conversations. Messages awaiting verification remain archived until an administrator confirms receipt. Set up accounts, keys, plugins and permissions separately, then [connect a platform](/en/platforms/#adapters-in-beta-rc).

## Import into an existing bot

For an existing bot use **Learning → Import files**. The following limits apply to that screen. Supported formats include persona JSON v1, `bot_config.toml`, expression JSON v1, slang JSON v1/v2, `.amembundle` v1/v2 and WebUI backup ZIP v1. The browser accepts up to 2 MiB and 2,000 records at once.

1. Choose an authorized export. Give the source a stable label, `<Your Source Name>`, and reuse it for later imports from the same installation.
2. Match each group and direct chat to its destination. Leave uncertain matches empty. Keep private records in their corresponding private chats.
3. Expand the selection and preview the import. Check new, archive-only, duplicate and conflicting counts before confirming.
4. Verify the sources under Learning. In **Verify imports**, records with uncertain receipt stay archived until you can establish they arrived. Verifying receipt leaves the accuracy of the statement open.

[Bot settings](/en/config/bot/) · [Backup and recovery](/en/backup/)
