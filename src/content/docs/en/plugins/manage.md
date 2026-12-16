---
title: Plugin management
description: Review updates, roll back, retain or restore data, and diagnose failed commands.
---

## Versions and retained data

The review and data choices below apply to the **Beta RC**. In Starlight, your greeting is a **setting**. The counter in each chat is **plugin data**. They can change independently.

| Goal | What to select | Result |
| --- | --- | --- |
| Take a break | **Installed → View details → Disable** | Keeps settings and per-chat data |
| Update and continue counting | **Updates → View details → Review update**, then **Keep data for the target version** | The new version starts with default settings and keeps each chat’s count |
| Go back one version | **Installed → View details → Review rollback** | Restores that version’s saved settings. The data choice determines what happens to the counters |
| Remove it for a while | **Uninstall → Keep data for reinstallation → Confirm uninstall** | Retains per-chat data only. Reinstallation needs the package, settings, dependencies and authorization again |

## Updates and rollback

1. Open the plugin details. If the files need to be fetched, choose **Download and review update**. The review inspects the files without running the plugin. Select **Back to details** to keep your current version.
2. Review added and removed permissions, especially access to recent messages. Check the source, changed files, required packages and settings. Rollback uses the previous version saved on this device. Withdrawn or blocked releases and packages with a mismatched origin may be unavailable.
3. If the plugin has data, check the chat count and storage size. A change in source or read permissions may leave **Permanently clear this data** as the only option. To keep the counts, go back and stay on your current version. **Rolling back later cannot recover cleared data.**
4. Within 15 minutes, choose **Confirm update** or **Confirm rollback**. Review again if the preview expires or settings change. Both operations leave the plugin disabled. Check settings, prepare any required packages, review permissions and select **Authorize and enable**.

Send the Starlight command in the original conversation. With a previous count of 2, retained data and an increment of 1, the next response should show 3. Use the chat itself for this check because the test panel uses temporary data.

## Uninstall and restore

Find the copy under **Plugins → Retained data**. Open the marketplace entry with the same source, version and package contents. Under **Restore retained data**, choose the matching copy and click **Install and restore**. Set your greeting and authorize the plugin again. **Install fresh** starts empty and leaves the saved copy intact.

To permanently delete a retained copy after uninstalling, select it under **Retained data** and choose **Clear data → Confirm clear**. For an installed plugin, **Clear data and disable** clears its data across **all chats** for this bot. [See the update, rollback and restore JSON](/en/json/plugins/#versions-and-data-retention).

## Call history and troubleshooting

For a missing command, try `/<Plugin ID>:<Command> <Your Input>` to avoid name collisions. Check that the plugin is enabled, dependencies are ready and the chat allows replies. History and model permissions may expose additional content or incur charges.

On the **Beta RC**, the deployer can check what happened to that command.

1. Open **Plugins → Installed → View details → Health**. Check **Last live call** and **Last failure** against the time you sent the command. Test previews and management actions are recorded separately from live calls.
2. Expand **Call and management history**, click **Refresh history** and choose **Failures only**. Up to 64 recent entries from the same source can include older versions. Check the version, time and failure reason. Model usage covers only generation requested directly by the plugin.
3. If the call succeeded but the reply is missing, check the [Reply log](/en/webui/history/#reply-log-and-delivery-status) for delivery confirmation.
4. If the installation and packages are ready and you want to reload, let pending commands finish first. Select **Reload plugin → Confirm reload**. Reloading keeps plugin data and permissions, restarts call counters and discards pending results. Old messages stay in history. Send a new command in a local chat to check the result.

For example, Health can show zero live calls right after a reload while Starlight continues counting from the last number in your chat. [See the history and reload JSON](/en/json/plugins/#plugin-health).
