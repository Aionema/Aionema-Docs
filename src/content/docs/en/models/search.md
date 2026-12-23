---
title: Web search
description: Assign a search provider to Planner, set limits and inspect usage and results.
---

Planner can decide when to look up public pages in group and direct chats. The provider receives query terms and search options. [Set up Planner](/en/models/) and check a normal reply first.

## Assign a provider

1. Sign in as the deployer and open **Models → Tasks → Web search → Settings**.
2. Select Tavily, Keenable or DeepSeek. Enter the provider’s API key privately in the console. Search stores its own key. Leave it blank to reuse the current key with the same provider. Switching providers clears the previous key and requires a new one.
3. Set the limits below and click **Apply**. All chats share these settings. Start with one search per turn to check costs.
4. Choose **Test service**. This sends the test query configured in Research mode. It counts as one request and may incur a charge.

| Setting | Range | Initial value |
| --- | --- | --- |
| Searches per turn | 1–5 | 3 |
| Results per search | 1–5 | 3 |
| Daily request limit | 1–1000 | 50 per UTC day |

## Check results and usage

In an authorized direct chat, ask about a topic that needs public information. Open **View steps** and inspect the tool and model calls. Planner can follow up on a result. `STOP` marks the end of the search. Some questions need no search.

Check today’s count on the Web search card. This limit covers search requests only. Reviewing results and writing a reply can incur separate model charges. At the limit, wait for the next UTC day or have the deployer adjust the limit. To turn search off, select **Unassign and clear key**.

[Search JSON](/en/json/models/#web-search) · [Call history and logs](/en/webui/history/)
