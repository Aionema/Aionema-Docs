---
title: Appearance and administrators
description: Set the language, appearance and layout and manage individual sign-ins.
---

## Language and appearance

On Beta RC, **Web interface** in the sidebar opens `#/preferences`. **Life archive** has a separate page at `#/life-archive`. In **Web interface**, choose a typeface, text size and spacing. Try **Large** and **Comfortable** for longer conversations, or **Compact** to see more at once. Preview your changes and choose **Save** or **Cancel**. Changing the language refreshes the page.

On alpha.24, use **Language & theme** on the sign-in page or sidebar. Choose English or Simplified Chinese, switch between light, dark or system colors, and preview accent, background and sidebar colors before saving. Your preferences stay in this browser. Original messages and names keep their language.

## Administrator tokens

Check that `AIONEMA_DATA` points to the original directory. From the program folder, issue a token to a trusted administrator. On Windows use `.\aionema.exe`. With Docker replace `./aionema` with `docker compose exec aionema aionema`.

```sh
./aionema admin add "<Your Admin Name>"
```

The new token appears once. To end that person’s access, use `./aionema admin revoke "<Your Admin Name>"`. This also invalidates their existing sessions. Keep the original deployer token private.

[Sign-in](/en/chat/) · [Sign-in troubleshooting](/en/faq/setup/)
