---
title: Data and plugins
description: Locate stored data, verify backups and resolve issues with plugins or external payments.
---

## Missing history after restart

Stop the new process. Check the version, sidebar name and ID. A blank bot or first-run prompt often means you opened another folder.

Check `AIONEMA_DATA` for custom storage. For the alpha.24 launcher, check these defaults.

| System | Launcher folder |
| --- | --- |
| Windows | `%LOCALAPPDATA%\Aionema\0.1.0-alpha.24` |
| macOS | `~/Library/Application Support/Aionema/0.1.0-alpha.24` |
| Linux | `$XDG_DATA_HOME/aionema/0.1.0-alpha.24` / `~/.local/share/aionema/0.1.0-alpha.24` |

Running `serve` directly without a data setting uses `aionema-data` in the working directory. For Docker check the project name, actual mount, write access at `/data` and volume name. Once you find the original directory, [restart](/en/deploy/) and skip creation.

## Plugin command has no effect

Check the enabled state, full command name and chat permissions. Updates and rollbacks require a new grant. Inspect the [plugin call history](/en/plugins/manage/).

## Counter reset after reinstalling

Check whether you installed a fresh copy. Restoring retained data needs the original publisher, source, version and package contents. The test panel uses temporary storage.

## Third-party charges and refunds

Check the payee, order and subscription through the payment channel. Contact the counterparty or payment provider directly. Uninstalling a plugin does not automatically cancel an external subscription. See [third-party payment terms](/en/about/eula/#4-deployment-costs-and-third-party-payments).

[Backup and recovery](/en/backup/) · [MaiBot imports](/en/backup/maibot/) · [Plugin management](/en/plugins/manage/)
