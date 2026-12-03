---
title: Archive and Unarchive Runs
description: Move runs and RunGroups you no longer need off the Testomat.io Runs page into the archive, find them there, and bring them back.
type: article
url: https://docs.testomat.io/project/runs/archive-and-unarchive-runs
head:
  - tag: meta
    attrs:
      name: keywords
      content: archive runs, archive rungroups, runs archive, groups archive, unarchive, Testomat.io
---

Archive old runs to keep the **Runs** page focused on current work. You can bring archived runs back any time.

![Diagram: Where a run goes - active run → Move to Archive → Runs Archive → Unarchive → back on the Runs page](./images/archive-and-unarchive-runs/diagram.png)

## Archive a Run or RunGroup

1. Open the extra menu (`⋯`) of the run or RunGroup.
2. Select **Move to Archive**.
3. Click **Confirm**.

![Move to Archive in the extra menu of a run](./images/archive-and-unarchive-runs/1-move-run-to-archive.png)

The run leaves the main list and moves to the **Runs Archive**. Archiving a RunGroup archives all its runs too.

To archive several runs at once:

1. Click the **Multi-select** icon on the **Runs** page.
2. Select the runs.
3. Click **Archive** in the bottom panel.

![Archive in the bulk actions panel with three runs selected](./images/archive-and-unarchive-runs/2-bulk-archive-runs.png)

Bulk archiving works for runs, not for RunGroups.

:::note

If a run still has **Pending** tests, archiving finishes it: the run becomes **Terminated**, and the pending tests become **Skipped**. Other results stay as they are.

:::

## Find Archived Runs

Click **Runs Archive** or **Groups Archive** at the bottom of the **Runs** page.

![The Runs Archive and Groups Archive cards at the bottom of the Runs page](./images/archive-and-unarchive-runs/3-runs-groups-archive-buttons.png)

The **Runs Archive** has its own filters: **State**, **Date Range**, **Status**, **Assigned to**, **Environment**, and **Field**. Turn on **Rungroup Structure** to see archived runs in their groups. Click a run to see its details.

![The filters on the Runs Archive page](./images/archive-and-unarchive-runs/4-runs-archive-filters.png)

The **Groups Archive** lets you search groups by name, filter them by **Group type** (Build, Release, Sprint) or **Finish Range**, and sort them by name or date.

Old runs are also moved to the archive automatically after the period set in **Purge Old Runs**. See [Automatic Purge](https://docs.testomat.io/project/runs/purge-runs-and-rungroups#automatic-purge).

## Unarchive Runs and RunGroups

1. In the archive, open the extra menu (`⋯`) of the run or RunGroup.
2. Select **Unarchive**.

![Unarchive in the extra menu of an archived run](./images/archive-and-unarchive-runs/5-unarchive-run.png)

You can also open the archived run and click **Unarchive** in its details.

![The Unarchive button in the details of an archived run](./images/archive-and-unarchive-runs/5-unarchive-run-window.png)

To unarchive several runs, click the **Multi-select** icon, select the runs, and click **Unarchive**.

The run is back on the **Runs** page. Unarchiving a RunGroup brings back all its runs.

## Next Steps

- [Purge Runs and RunGroups](https://docs.testomat.io/project/runs/purge-runs-and-rungroups)
- [Find and Pin Runs](https://docs.testomat.io/project/runs/find-and-pin-runs)
