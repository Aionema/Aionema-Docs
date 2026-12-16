---
title: Plugin management JSON
description: Configure, update, roll back, reinstall, inspect or reload a plugin.
sidebar:
  label: Plugin management
---

See [Plugin marketplace](/en/plugins/). Replace placeholders and versions using the [current settings](/en/json/).

## Plugin settings

Get the installed item’s `key` and `version_token` from `GET /api/plugins`. This is the [Starlight plugin](/en/plugins/) configuration sent to `POST /api/plugins/manage`. Check other plugins for their own fields.

```json
{
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>",
  "action": "configure",
  "config": {
    "greeting": "<Your Greeting>",
    "step": 1,
    "show_count": true
  }
}
```

`greeting` is the greeting, `step` is the increment and `show_count` displays the count. `configure` saves the settings. Enabling or removing a plugin takes separate confirmation.

## Versions and data retention

**Beta RC.** Read `GET /api/plugins?view=installed` and take `key` and `version_token` from the matching item. [Review update](/en/plugins/manage/#updates-and-rollback) can send the following to `POST /api/plugins/review`.

```json
{
  "action": "update",
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>"
}
```

Review the versions, permissions and `storage`. Check `expires_in_seconds`. A preview lasts up to 15 minutes. Its single-use `review_id` belongs to that login, bot and operation. If the user confirms an update with existing data and `storage.can_keep` is `true`, send the following to `POST /api/plugins/manage`.

```json
{
  "action": "update",
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>",
  "review_id": "<Review ID>",
  "data_policy": "keep",
  "confirm": true
}
```

- To roll back, set `action` to `rollback` in both requests and use the new rollback `review_id`. Both operations leave the plugin disabled. Read back the state and check settings before authorizing it separately.
- Omit `data_policy` when there is no stored data. For existing data, use `keep` to continue or `clear` only with explicit permission for permanent deletion. Stop if keeping data is unavailable. Recheck state if a review expires or the outcome is uncertain.
- Uninstall with `action: "remove"`, current `key` and `version_token`, and `confirm: true`. Choose `data_policy` when data exists. `keep` retains only per-chat plugin data. Disabling uses `action: "disable"` without a data policy.

For reinstallation, take the selected copy’s `token` from the matching marketplace item’s `restorable[]`. **Install and restore** sends the following to `POST /api/plugins/manage`. The source, version and contents must match. Use the current marketplace item’s key and version token.

```json
{
  "action": "install",
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>",
  "data_policy": "restore",
  "restore_token": "<Selected Retained Data Token>",
  "confirm": true
}
```

## Plugin health

**Beta RC.** As the deployer, read `health` and `has_history` from the matching item in `GET /api/plugins`. Opening [Call and management history](/en/plugins/manage/#call-history-and-troubleshooting) sends these two fields to `POST /api/plugins/history`.

```json
{
  "key": "<Plugin Key>",
  "version_token": "<Plugin Version Token>"
}
```

`entries` lists the newest records first. `limit` is the per-source history limit. `lost` counts diagnostic records that could not be saved since startup. Delivery is recorded separately from successful execution.

Only after the user confirms a reload of an enabled plugin, add `"action": "reload"` and `"confirm": true` to the object above and submit it to `POST /api/plugins/manage`. Read the plugin list again. Reloading keeps plugin data and discards pending results.
