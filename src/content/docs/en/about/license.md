---
title: Open-source license
description: Read the AGPL-3.0-only license and find the corresponding source for an Aionema installation.
---

The [project manifest](https://github.com/Aionema/Aionema/blob/main/Cargo.toml) specifies `AGPL-3.0-only` for the main program. The [license distributed with the program](https://github.com/Aionema/Aionema/blob/main/LICENSE) governs your rights and obligations. The [SPDX entry](https://spdx.org/licenses/AGPL-3.0-only.html) identifies the license and its text.

## Running and modifying the program

You may run the original program, study it, modify it and use it on your own machines, including for commercial purposes. Receiving or running a copy requires no separate acceptance. The applicable license conditions govern modification and propagation. See sections 2 and 9.

## Distributing copies

- **Source code.** Preserve required copyright, license and warranty notices and include the license. Mark changes and relevant dates prominently, and license the covered work as a whole in accordance with section 5.
- **Binaries and installers.** Provide the corresponding source by a method permitted in section 6. Include the relevant scripts needed to generate, install, run and modify that version.
- Recipients receive rights under the license. Avoid imposing further restrictions on those rights. See sections 7 and 10.

## Modified network services

If you modify Aionema and make that version available for remote interaction over a network, section 13 requires a prominent offer to all those users to obtain the corresponding source for that version free of charge. The source must match the running version. If you have local changes, a link to the original upstream repository alone will omit those changes.

## Source for a running instance

1. Append `/license` to the server address to read the terms. The `/source` path serves or redirects to the source offered by that instance. In chat, send `/source` or `/源码` to request the link.
2. Operators of a modified version can set `AIONEMA_SOURCE_URL` to the corresponding source URL or `AIONEMA_SOURCE_ARCHIVE` to the local source archive. When setting `AIONEMA_PUBLIC_ORIGIN`, use an address reachable by remote users. Verify the link and version from a user’s perspective.
3. Before publishing, exclude administrator tokens, API keys, chat records, memory databases and personal backups from the source tree.

## Project collaboration policy

The project prohibits using Anthropic products, including Claude and Claude Code, to obtain, develop, modify or redistribute Aionema. It declines contributions made with those products. The [collaboration policy](/en/about/contributing/) covers indirect use, reviews, tests and human submission. AGPLv3 rights remain unchanged.

## Other components

Third-party libraries, plugins, model weights and external services may each have their own terms. Check the accompanying notices and provider documentation. The [End User License Agreement](/en/about/eula/) covers self-hosting and external services.
