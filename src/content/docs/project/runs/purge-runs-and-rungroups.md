---
title: Purge Runs and RunGroups
description: Remove runs and RunGroups you no longer need in Testomat.io in two safe steps - purge them into the archive, then delete them for good if you're sure - and set how long runs are kept.
type: article
url: https://docs.testomat.io/project/runs/purge-runs-and-rungroups
head:
  - tag: meta
    attrs:
      name: keywords
      content: purge runs, purge rungroups, delete runs, archive, automatic purge, purge old runs, retention, permanent deletion, Pulse, Testomat.io
---

Purge replaces **Delete** for runs and RunGroups. Nothing disappears at once: a purged run is compressed and moved to the archive, where you can still restore it. Only deleting it from the archive removes it for good.

![Diagram: Two-step purge - Purge or automatic purge → Archive (purged badge, stack traces removed) → restore, or delete for good](./images/purge-runs-and-rungroups/diagram.png)

## Purge a Run or RunGroup

1. Open the extra menu (`⋯`) of the run or RunGroup.
2. Select **Purge**.
3. Confirm the purge.

![Purge in the extra menu of a run](./images/purge-runs-and-rungroups/1-purge-run-option.png)

The run moves to the **Runs Archive** with a **purged** badge.

![A run with the purged badge in the Runs Archive](./images/purge-runs-and-rungroups/2-purged-runs-in-archive.png)

To purge several runs, click the **Multi-select** icon, select the runs, and click the trash icon in the bottom panel.

## What Purge Keeps

| Kept | Removed |
| --- | --- |
| Test results, attachments, logs, screenshots, custom statuses | Stack traces, to save space |

| You purge | What happens |
| --- | --- |
| **A run** | It moves to the archive with a **purged** badge. |
| **A RunGroup** | The group is deleted, and its runs move to the archive with a **purged** badge. |
| **A run still in progress** | It is terminated first: recorded results stay, and **Pending** tests become **Skipped**. |

:::note

A run terminated by purge keeps its **Terminated** state after you restore it, and it can't be continued. You can still open and read it.

:::

:::caution

Purge moves up to 20,000 runs from one RunGroup to the archive. If the group has more, the runs beyond 20,000 are deleted for good.

:::

## Automatic Purge

Every day, finished runs older than the set period are purged in the same way: they move to the archive with a **purged** badge. Runs that you archived yourself are skipped.

| Plan | Default period | Maximum period |
| --- | --- | --- |
| Paid plans | 90 days | 365 days |
| Free plan | 60 days | 60 days |

The archive has no time limit, so nothing is deleted for good without you.

To change the period:

1. On the **Runs Archive** page, click the extra menu (`⋯`) at the top right.
2. Select **Purge Old Runs**.
3. Enter the number of days.
4. Click **Save**.

![Purge Old Runs in the extra menu of the Runs Archive](./images/purge-runs-and-rungroups/3-purge-old-runs-option.png)

The same setting is in **Settings** → **Project**. See [Purge Old Runs](https://docs.testomat.io/management/project/settings/#purge-old-runs).

## Delete for Good

:::caution

Deleting a run from the archive can't be undone.

:::

1. Open the **Runs Archive**.
2. Open the extra menu (`⋯`) of the run.
3. Select **Delete**.
4. Confirm the deletion.

![Delete in the extra menu of an archived run](./images/purge-runs-and-rungroups/4-delete-run-forever.png)

To keep a copy before you delete the run, select **Download as CSV** in the same menu.

## Track Purges in Pulse

Every purge and deletion is logged in [Pulse](https://docs.testomat.io/project/pulse/) as a **Deleted run** event. The event says how the run left: the system purged it when it expired, a user purged it, or it was deleted from the archive.

![A Deleted run event in Pulse for a run purged on expiration](./images/purge-runs-and-rungroups/5-purged-run-pulse.png)

## Next Steps

- [Archive and Unarchive Runs](https://docs.testomat.io/project/runs/archive-and-unarchive-runs)
- [Bulk Actions for Runs](https://docs.testomat.io/project/runs/bulk-actions-for-runs)
