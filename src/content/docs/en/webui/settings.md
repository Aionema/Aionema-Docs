---
title: Appearance, prompts and access
description: Set display preferences, edit system prompts and manage administrator access.
---

## Language and appearance

**Web interface** in the sidebar opens `#/preferences`. **Life archive** has a separate page at `#/life-archive`. In **Web interface**, choose a typeface, text size and spacing. Try **Large** and **Comfortable** for longer conversations, or **Compact** to see more at once. Preview your changes and choose **Save** or **Cancel**. Changing the language refreshes the page.

Choose English or Simplified Chinese, switch between light, dark or system colors, and preview accent, background and sidebar colors before saving. Your preferences stay in this browser. Original messages and names keep their language.

## System prompts

System prompts govern requests for **all chats with this Life**. To change only one group’s tone, use [Chat settings](/en/webui/chats/) instead.

1. Select an authorized chat. Under **Learning**, click **Start research**, then **System prompts**. This opens live settings. The isolated experiment view has separate controls.
2. Select a group and prompt. RC.3 has 64 prompts in nine groups covering planning, replies, group review, vision, learning, memory, web search, plugins, reflection and tests. For example, open **Images and stickers → Vision question** to adjust what the model should look for.
3. Edit the draft and compare **Base prompt preview** with **Default text**. The preview excludes live messages. Each prompt accepts up to 12,000 characters, with an additional 8,192-byte limit for the text embedding test sentence. Keep credentials and private examples out of prompts.
4. **Restore default** only resets the current draft. Check the number of edits, then **Save changes** to apply them together. Saving cancels pending replies generated under the old instructions. Use a new test message to verify the result.

Keep the placeholders needed by each template. `{{seconds}}` supplies the wait time, `{{sample_reply}}` the role’s test reply, `{{system}}` the plugin’s original instructions and `{{message}}` its last user message. Removing `{{system}}` replaces the plugin’s original instructions.

Changing the compatible image embedding prompt clears the existing image vectors and requires fresh permission. Source permissions, tool access and output validation remain in force. [Prompt settings JSON](/en/json/console/#system-prompts)

## Administrator tokens

Check that `AIONEMA_DATA` points to the original directory. From the program folder, issue a token to a trusted administrator. On Windows use `.\aionema.exe`. With Docker replace `./aionema` with `docker compose exec aionema aionema`.

```sh
./aionema admin add "<Your Admin Name>"
```

The new token appears once. To end that person’s access, use `./aionema admin revoke "<Your Admin Name>"`. This also invalidates their existing sessions. Keep the original deployer token private.

[Sign-in](/en/chat/) · [Sign-in troubleshooting](/en/faq/setup/)
