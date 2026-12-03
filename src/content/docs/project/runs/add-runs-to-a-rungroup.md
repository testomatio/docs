---
title: Add Runs to a RunGroup
description: Put runs into a Testomat.io RunGroup - start a new run inside the group, report automated runs into it, move existing runs in, or require a group for every new run.
type: article
url: https://docs.testomat.io/project/runs/add-runs-to-a-rungroup
head:
  - tag: meta
    attrs:
      name: keywords
      content: add run to rungroup, move run, add existing run, subgroup, TESTOMATIO_RUNGROUP_TITLE, require rungroup, Testomat.io
---

A RunGroup becomes useful once it holds runs. You can start new runs inside it, report automated runs into it, or move runs you already have.

![Diagram: Three ways into a group - new run in the group, Move, Add Existing Run → RunGroup](./images/add-runs-to-a-rungroup/diagram.png)

## Start a Run in the Group

1. Open the RunGroup.
2. Click **Manual Run**.

![The Manual Run button in an empty RunGroup](./images/add-runs-to-a-rungroup/1-add-manual-run-to-group.png)

The group is already filled in for the new run. Set up the rest and launch it. See [Launch a Manual Run](https://docs.testomat.io/project/runs/launch-a-manual-run).

Other run types are in the group's extra menu (`⋯`): **Mixed Run**, **Automated Run on CI**, and **Add Automated Run**. To keep a group inside the group, select **Add Subgroup**.

You can also pick a group in the **Rungroup** field of any new run. For automated runs, report them with the group's title in `TESTOMATIO_RUNGROUP_TITLE`, for example `TESTOMATIO_RUNGROUP_TITLE="Build ${BUILD_ID}"`.

Open the group to see its runs and their results.

![The runs inside a RunGroup](./images/add-runs-to-a-rungroup/2-runs-in-group.png)

## Move a Run into a Group

1. Open the run's extra menu (`⋯`).
2. Select **Move**.
3. Choose the RunGroup.
4. Click **Move**.

![Move in the extra menu of a run](./images/add-runs-to-a-rungroup/3-move-run-option.png)

To move several runs at once, use **Move** in the bulk actions panel. See [Bulk Actions for Runs](https://docs.testomat.io/project/runs/bulk-actions-for-runs).

## Add Existing Runs from the Group

1. Open the RunGroup's extra menu (`⋯`).
2. Select **Add Existing Run**.
3. Select the runs.
4. Click **Move Runs to Group**.

![Add Existing Run in the extra menu of a RunGroup](./images/add-runs-to-a-rungroup/4-add-existing-run-option.png)

The runs now appear inside the group.

## Require a RunGroup for Every Run

To keep every new run inside a group, make the group required:

1. Go to **Settings** → **Project**.
2. In **Runs settings**, turn on **Enable to require a RunGroup for new runs**.

![The Runs settings card with the RunGroup requirement turned on](./images/add-runs-to-a-rungroup/5-runs-setting-rungroup-requirement.png)

From now on, a new manual, automated, or mixed run can't launch until you pick a group. The **Rungroup** field turns red until you do.

## Next Steps

- [RunGroup Report](https://docs.testomat.io/project/runs/rungroup-report)
- [Merge Strategies](https://docs.testomat.io/project/runs/merge-strategies)
