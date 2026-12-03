---
title: RunGroup Report
description: Read the result of a Testomat.io RunGroup - the summary by merge strategy, the chart, the runs list with your own columns, the Combined Report with group statistics, and finish all pending runs at once.
type: article
url: https://docs.testomat.io/project/runs/rungroup-report
head:
  - tag: meta
    attrs:
      name: keywords
      content: rungroup report, rungroup chart, runs list, combined report, group statistics, finish pending runs, custom view, Testomat.io
---

The RunGroup report shows how a whole sprint, release, or build went. To open it, click the RunGroup name on the **Runs** page.

![A RunGroup report with the chart, status, and runs list](./images/rungroup-report/1-rungroup-report-quickview.png)

| Part | What it shows |
| --- | --- |
| **Chart** | Up to 50 latest runs in the group. Use the arrows to see older ones. |
| **Status** | The group result, counted by its [merge strategy](https://docs.testomat.io/project/runs/merge-strategies). |
| **Runs list** | Each run with its passed, failed, and skipped counts, assignee, and finish time. |

Archived runs don't count toward the result. To see them, click the archived counter. It opens the **Groups Archive**.

With AI features turned on in **Company Settings**, you can also click **Rungroup Statistic Report**. See [RunGroup Statistic Report](https://docs.testomat.io/advanced/ai-powered-features/ai-powered-features/#rungroup-statistic-report).

## Combined Report

The **Combined Report** shows the results of all runs in a RunGroup on one page, including the runs in nested groups. Use it to see how a release went without opening each run.

1. Open the RunGroup.
2. Click **Combined Report** at the top right.

![The RunGroup page with the Combined Report button](./images/combined-report.png)

The runs and their tests show on the left. The group statistics show on the right.

![The Combined Report with the runs and tests on the left and the group statistics on the right](./images/combined-report-stats.png)

The **Rungroups, runs** list is a table with fixed columns: the run title, environment, number of tests, defects, status, assignee, and finish time.

The **Tests** matrix shows each test in a row and each run in a column. The column number matches the run in the list above. A dash means that the test is not in that run.

- Use the pager above the matrix to move between pages of 10 runs.
- Scroll down to load more tests.
- Click a result to open the test report.

The group status follows the merge strategy of the RunGroup, for example "Failed based on 3 runs with realistic strategy".

| Tile | What it shows |
| --- | --- |
| **Pass rate** | The percentage of passed tests |
| Runs | The number of runs by type, such as `3 manual` |
| **Wall-clock** | The time from the first run start to the last run finish, and the total time of all runs |
| **Total tests** | The number of unique tests, and how many times they ran |
| **Tests in all runs** | Tests that are in every run of the group |
| **Passed in all runs** | Tests that passed in all runs where they ran |
| **Failed in all runs** | Tests that failed in all runs where they ran |
| **Skipped in all runs** | Tests that were skipped in all runs where they ran |
| **Flaky** | Tests that passed in some runs and failed in others |
| **Reviewed** | Tests that failed before and passed in a later run |
| **Degraded** | Tests that passed before and failed in a later run |

To compare runs side by side, click **Compare Runs** at the top right. See [Compare Runs](https://docs.testomat.io/project/runs/compare-runs#compare-runs-in-a-rungroup).

:::note

The report includes up to 100 runs. The **Combined Report** button becomes available when at least one run on the first level of the group is finished.

:::

## Finish Pending Runs

Close all unfinished runs of a RunGroup in one action, without opening and finishing each run.

1. Open the RunGroup.
2. Click the extra menu (`⋯`) at the top right.
3. Select **Finish Pending Runs**.
4. Check the number of runs in the confirmation.
5. Click **Finish runs**.

![Finish Pending Runs in the extra menu of a RunGroup](./images/finish-pending-runs.png)

Done. You see the message "N run(s) finished", and the list of runs updates.

The action finishes manual runs in progress, paused runs, scheduled runs that did not start, relaunched runs, and automated and mixed runs. It includes the runs in nested groups. If you start it from a subgroup, it finishes only that subgroup and its nested groups.

:::note

Tests without a result become **Skipped**. Passed and failed results stay as they are.

:::

If the group has no pending runs, you see the message "There are no pending runs in this group", and nothing changes.

## Choose the Columns of the Runs List

1. Click **Custom** above the runs list.
2. Click the settings icon.
3. Select the columns you need and set their width.
4. Click **Save**.

The layout applies to every RunGroup and to the **Runs** page.

## Next Steps

- [Merge Strategies](https://docs.testomat.io/project/runs/merge-strategies)
- [Compare Runs](https://docs.testomat.io/project/runs/compare-runs)
