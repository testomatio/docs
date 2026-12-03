---
title: Compare Runs
description: Put Testomat.io runs side by side to find flaky, fixed, and newly broken tests - pick any runs on the Runs page, or compare the runs of a RunGroup.
type: article
url: https://docs.testomat.io/project/runs/compare-runs
head:
  - tag: meta
    attrs:
      name: keywords
      content: compare runs, combined report, compare to, main run, flaky tests, degraded tests, reviewed tests, regression, rungroup, Testomat.io
---

Compare runs to see what changed between them: whether a fix worked, or whether something else broke.

![Diagram: Flaky, Reviewed, Degraded - run 1 → run 2: passed → failed = Degraded; failed → passed = Reviewed; results differ across runs = Flaky](./images/compare-runs/diagram.png)

| Mark | Means |
| --- | --- |
| **Flaky** | Passed in some runs, failed in others |
| **Reviewed** | Failed before, passed later |
| **Degraded** | Passed before, failed later |

## Compare Any Runs

1. Go to the **Runs** page.
2. Click the **Multi-select** icon.
3. Select the runs.
4. Click **Compare** in the bottom panel.

![Compare in the bulk actions panel with three runs selected](./images/compare-runs/1-compare-runs-option.png)

The runs open side by side, and each test shows its result in every run.

## Compare Runs in a RunGroup

1. Open the RunGroup.
2. Click **Combined Report**.
3. Click **Compare Runs**.

![The Combined Report button in a RunGroup](./images/compare-runs/2-combined-report-option.png)

The runs of the group line up in one view. The **Overview** lists them with numbers, and the **Summary** counts the tests: **Total Tests**, **Tests in all runs**, **Total Passed**, **Total Failed**, **Flaky**, and **Total Skipped**.

The comparison starts from the first run, marked **Main Run**. To compare against another run, click **Compare To** next to it.

![The Compare To button next to a run in the Overview](./images/compare-runs/3-compare-to-combined-reports.png)

To read the group statistics, see [Combined Report](https://docs.testomat.io/project/runs/rungroup-report#combined-report).

:::note

Comparing shows runs side by side. It doesn't combine their results into one run. For that, see [Merge Runs](https://docs.testomat.io/project/runs/merge-strategies#merge-runs).

:::

## Next Steps

- [RunGroup Report](https://docs.testomat.io/project/runs/rungroup-report)
- [Relaunch a Run](https://docs.testomat.io/project/runs/relaunch-a-run)
