---
title: Models and costs
description: Check credentials, timeouts, provider usage and image permissions.
---

## Model authentication failed

Check the protocol and API base URL under Models. Copy the exact model ID from your provider. Check the account, key region and model access, then review the current assignment after editing a service.

## Request timeout

Check connectivity from the host running Aionema. Inside Docker, `127.0.0.1` points to the container itself. Test one service before extending the timeout for a slow response.

## Model charges and image recognition

- **Charges without replies.** Deciding to remain silent can involve a model request. Use Receive only to stop new messages from reaching external services. A temporary pause only affects replies.
- **No image description.** Check static format, size, vision test, applied service, visual consent and remaining quota. Older images require a [separate rebuild](/en/memory/images/).
- **Incomplete image output.** Review [the output limit](/en/memory/images/) and check the Vision response format. The daily quota controls call count separately.
- **Several calls for one reply.** In [Logs → Recent calls](/en/webui/history/#export-logs), filter by role to separate group review, Planner, Replyer, learning, search and visual requests. Search has a separate [daily limit](/en/models/search/).

Usage totals only include the numbers the provider reported. Check the provider’s bill for actual charges. The operator manages limits, renewals and payments. [Costs and third-party payments](/en/about/eula/#4-deployment-costs-and-third-party-payments)

[Model setup](/en/models/) · [Parameters](/en/models/parameters/) · [Visual memory](/en/memory/images/)
