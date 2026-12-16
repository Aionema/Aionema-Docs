---
title: Memory management
description: Check sources, edit records or test in isolation, and manage sharing and erasure.
---

## Live edits and isolated experiments

**On Beta RC, Start research lets you edit real long-term memory directly.** Choose **Isolated experiment** to try an edit privately. Ordinary conversations continue during live maintenance.

- **Correct a live record.** Select the chat, then **Learning → Start research** or **Edit memory** in the conversation. Review the source, version and scope. Edit the entry and give a reason. **Save to long-term memory** applies the change immediately. Verify the new version and **Edit history**, then exit.
- **Test a change first.** Choose **Learning → Isolated experiment**, enter `<Your Experiment Name>` and save to the branch. Review a mainline change separately before applying anything to live memory. On alpha.24, **Start research** opens this branch workflow.

Updates invalidate affected references, image indexes and pending replies that rely on the older record. If the version changed, read the original again before editing.

## Corrections and sharing permissions

On QQ or Telegram, quote your own message and send the literal prefix `更正：` followed by the correction. Look for the new version in the same chat. To limit one of your statements to its original chat, use `/knowledge item` to get the ID, then `/knowledge hold <Your Item ID>`.

Administrators can review sharing in **Learning → Knowledge & relationships**. With individual consent required, the speaker chooses the record, destination and purpose. Get the destination code with `/knowledge room` there. In the original chat, use `/knowledge allow <Your Item ID> <Target Room Code> explain` to allow a definition for 24 hours. Replace `explain` with `answer` for answering questions.

## Permanent source erasure

For an incorrect meeting place, use the correction steps above. **Erase source permanently removes the original event and related memories, indexes and summaries. This cannot be undone.** Handle previously exported archives and external backups separately.

1. Sign in as the deployer, select the chat and enable live editing. Under **Learning → Long-term memory**, check the record’s evidence and version.
2. The option appears only on eligible current or disputed records that trace back to one source event. Episodes, reviews and delivery results have no such control. For combined records, inspect the individual sources to identify the original event.
3. Expand **Erase source**, check the event ID, type the bot’s current name exactly as displayed and give a reason. Select **Permanently erase** only after verifying the source and impact. Search again to check related records.

[Long-term memory](/en/memory/) · [Visual memory](/en/memory/images/) · [Learning settings](/en/config/memory/)
