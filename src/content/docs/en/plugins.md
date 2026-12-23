---
title: Plugin marketplace
description: Find a plugin, authorize it and test the built-in example.
---

Sign in as the **deployer**, resume the bot if needed, exit Research mode and open **Plugins**. Native installations need Python 3.10 or later for plugins. Docker includes it. If Python cannot be found, set `AIONEMA_PLUGIN_PYTHON` to the executable’s absolute path and restart.

**Paid plugins** are transactions with the actual payee. Listing and compatibility checks provide no guarantee of pricing, delivery or refunds. [Third-party payments](/en/about/eula/#4-deployment-costs-and-third-party-payments)

<a id="native-catalog"></a>

## Sources and compatibility

- **MaiBot.** Sync the MaiBot catalog and choose MaiBot as the source. Select **Available or inspectable** or filter by compatibility. Search by name, author or purpose. The last local list remains available if a sync fails.
- **Aionema catalog.** Filter for listed Aionema releases. Install a bundled entry such as `demo.sparkline`, enable it and try `/sparkline 4 7 6 12 10 16`. Sync the Aionema catalog for newer release information.
- **A file you have, on builds with embedded runtime support.** Choose **Import native plugin**, select a `.aionema-plugin` file and check the publisher, version and permissions. If an older package is incompatible, ask the author for a matching version.

## MaiBot SDK 2.x support

Open a plugin’s details page. Check its author, version, instructions, dependencies and permissions, then read **MaiBot compatibility**. A version matched only by SDK 2.x can use just the listed interfaces.

- **Ready to inspect** or **Ready to test** means the next step is inspection or a local test. Check the result before enabling it.
- **Partial support** lists unavailable capabilities. If a feature you need is missing, choose another version or plugin.
- **Verified** applies to the interfaces shown. Check the plugin’s own switches and grant only the access you intend.

## Installation and activation

1. Search for `starlight` in **Plugins → Marketplace** and open **View details**. Check the source is Aionema and the ID is `aionema.starlight`.
2. Click **Install**. Choose a greeting with `greeting`, a counter increment with `step` and whether to display the count with `show_count`. Click **Save settings for this Life**. [Check these fields in JSON](/en/json/plugins/#plugin-settings).
3. Installation leaves it disabled. Review permissions and trust the source before clicking **Authorize and enable**. Plugins can use files and network access available to the system account running Aionema.
4. In a new local chat, send `/aionema.starlight:starlight <Your Nickname>` with your chosen nickname. With the defaults, you should see the greeting and 1, then 2 on your next message.

Installation and configuration apply to all chats. In a fresh chat the counter starts at 1. For a temporary test, go to **Installed → View details → Test a component**, choose the command, enter a nickname and run it once. The preview uses temporary data.

[Plugin management](/en/plugins/manage/) · [Plugin JSON](/en/json/plugins/)
