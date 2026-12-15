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

## Update, disable or remove

Check the release notes and permission changes before updating. Confirm the new version’s status under **Installed**. Use **Disable** for a break. Read the data removal notice before choosing **Uninstall**.

For a missing command, try `/<Plugin ID>:<Command> <Your Input>` to avoid name collisions. Check that the plugin is enabled, dependencies are ready and the chat allows replies. History and model permissions may expose additional content or incur charges.
