---
title: Install and manage plugins
description: Test the included Starlight plugin, find compatible packages and decide when to enable or remove them.
---

Sign in as the **deployer**, resume the bot if needed, exit Research mode and open **Plugins**. Native installations need Python 3.10 or later for plugins. Docker includes it. If Python cannot be found, set `AIONEMA_PLUGIN_PYTHON` to the executable’s absolute path and restart.

## Try a bundled plugin

1. Search for `starlight` in **Plugins → Marketplace** and open **View details**. Check the source is Aionema and the ID is `aionema.starlight`.
2. Click **Install**. Choose a greeting with `greeting`, a counter increment with `step` and whether to display the count with `show_count`. Click **Save settings for this Life**. [Check these fields in JSON](/en/json/#plugin-settings).
3. Installation leaves it disabled. Review permissions and trust the source before clicking **Authorize and enable**. Plugins can use files and network access available to the system account running Aionema.
4. In a new local chat, send `/aionema.starlight:starlight <Your Nickname>` with your chosen nickname. With the defaults, you should see the greeting and 1, then 2 on your next message.

Installation and configuration apply to all chats. In a fresh chat the counter starts at 1. For a temporary test, go to **Installed → View details → Test a component**, choose the command, enter a nickname and run it once. The preview uses temporary data.

<a id="native-catalog"></a>

## Find more plugins

- **MaiBot.** Sync the MaiBot catalog, filter by source and compatibility, then search by name, author or purpose. Check the supported functions in the details. Review the plugin’s own switches before enabling it. The previous list remains available if a sync fails.
- **Aionema catalog, alpha.25 source build.** Filter for listed Aionema releases. Install a bundled entry such as `demo.sparkline`, enable it and try `/sparkline 4 7 6 12 10 16`. Sync the Aionema catalog for newer release information.
- **A file you have, on builds with embedded runtime support.** Choose **Import native plugin**, select a `.aionema-plugin` file and check the publisher, version and permissions. If an older package is incompatible, ask the author for a matching version.

## Does the counter survive an update?

The review and data choices below apply to the **alpha.25 source build**. In Starlight, your greeting is a **setting**. The counter in each chat is **plugin data**. They can change independently.

| Goal | What to select | Result |
| --- | --- | --- |
| Take a break | **Installed → View details → Disable** | Keeps settings and per-chat data |
| Update and continue counting | **Updates → View details → Review update**, then **Keep data for the target version** | The new version starts with default settings and keeps each chat’s count |
| Go back one version | **Installed → View details → Review rollback** | Restores that version’s saved settings. The data choice determines what happens to the counters |
| Remove it for a while | **Uninstall → Keep data for reinstallation → Confirm uninstall** | Retains per-chat data only. Reinstallation needs the package, settings, dependencies and authorization again |

### Check what will change

1. Open the plugin details. If the files need to be fetched, choose **Download and review update**. The review inspects the files without running the plugin. Select **Back to details** to keep your current version.
2. Review added and removed permissions, especially access to recent messages. Check the source, changed files, required packages and settings. Rollback uses the previous version saved on this device. Withdrawn or blocked releases and packages with a mismatched origin may be unavailable.
3. If the plugin has data, check the chat count and storage size. A change in source or read permissions may leave **Permanently clear this data** as the only option. To keep the counts, go back and stay on your current version. **Rolling back later cannot recover cleared data.**
4. Within 15 minutes, choose **Confirm update** or **Confirm rollback**. Review again if the preview expires or settings change. Both operations leave the plugin disabled. Check settings, prepare any required packages, review permissions and select **Authorize and enable**.

Send the Starlight command in the original conversation. With a previous count of 2, retained data and an increment of 1, the next response should show 3. Use the chat itself for this check because the test panel uses temporary data.

### Restore data when reinstalling

Find the copy under **Plugins → Retained data**. Open the marketplace entry with the same source, version and package contents. Under **Restore retained data**, choose the matching copy and click **Install and restore**. Set your greeting and authorize the plugin again. **Install fresh** starts empty and leaves the saved copy intact.

To permanently delete a retained copy after uninstalling, select it under **Retained data** and choose **Clear data → Confirm clear**. For an installed plugin, **Clear data and disable** clears its data across **all chats** for this bot. [See the update, rollback and restore JSON](/en/json/#plugin-versions-and-data).

## When a command gets no reply

For a missing command, try `/<Plugin ID>:<Command> <Your Input>` to avoid name collisions. Check that the plugin is enabled, dependencies are ready and the chat allows replies. History and model permissions may expose additional content or incur charges.

On the **alpha.25 source build**, the deployer can check what happened to that command.

1. Open **Plugins → Installed → View details → Health**. Check **Last live call** and **Last failure** against the time you sent the command. Test previews and management actions are recorded separately from live calls.
2. Expand **Call and management history**, click **Refresh history** and choose **Failures only**. Up to 64 recent entries from the same source can include older versions. Check the version, time and failure reason. Model usage covers only generation requested directly by the plugin.
3. If the call succeeded but the reply is missing, check the [Reply log](/en/pacing/#trace-a-missing-reply) for delivery confirmation.
4. If the installation and packages are ready and you want to reload, let pending commands finish first. Select **Reload plugin → Confirm reload**. Reloading keeps plugin data and permissions, restarts call counters and discards pending results. Old messages stay in history. Send a new command in a local chat to check the result.

For example, Health can show zero live calls right after a reload while Starlight continues counting from the last number in your chat. [See the history and reload JSON](/en/json/#plugin-health).
