---
title: Run Report
description: Read a Testomat.io run report - the quick view and the full report, filters and search, test details and history, statistics, flaky tests, and your own column layout.
type: article
url: https://docs.testomat.io/project/runs/run-report
head:
  - tag: meta
    attrs:
      name: keywords
      content: run report, test results, full report, statistics, flaky tests, custom view, tree view, test history, Testomat.io
---

Every run turns into a report. Open it for a quick look on the **Runs** page, or open the full report when you need the whole picture.

## Quick View

Click a run on the **Runs** page. A panel opens with the run summary: status, duration, number of tests, dates, and who ran it. Below the summary is the list of tests.

![The quick view of a run report](./images/run-report/1-run-report-quick-view.png)

In the quick view, you can:

- filter tests by status with the **Passed**, **Failed**, **Skipped**, and **Pending** counters, or by assignee;
- search by title or message;
- sort the tests with **Sort**;
- click a test to see its details and its result history across runs;
- open the **Statistics** tab for results by suite, tag, label, assignee, priority, or custom status;
- open the **Defects** tab to see the linked defects.

![The status filters, search, and sort in the run report](./images/run-report/2-run-report-filters.png)

## Full Report

Click **Report** at the top of the run panel.

![The full run report](./images/run-report/3-run-report-full.png)

The full report adds:

- the **Overview**, grouped by **Suites**, **Tags**, **Labels**, **Assignees**, or **Priorities**, and sorted by name or by failures;
- the run **Summary**;
- **Flaky Tests** in the **Analytics** block, when there are any.

![Flaky Tests in the Analytics block of the full report](./images/run-report/4-flaky-tests-in-run-report.png)

To see the tests in their suites, click **Tree View** above the test list. Use the **↓** and **↑** keys to move between tests and read each one's details.

## Choose Your Columns

1. Open a run and click **Custom** next to **Sort**.
2. Click the settings icon.
3. Select the columns you want, such as status, duration, labels, tags, or priority, and set their width if you like.
4. Click **Save**.

![The Custom button next to Sort in the run report](./images/run-report/5-custom-view-run-report.png)

You can also drag a column edge to resize it. The new width is saved on its own. Your layout applies to every run report.

## Next Steps

- [Download a Run Report](https://docs.testomat.io/project/runs/download-a-run-report)
- [Share a Run Report](https://docs.testomat.io/project/runs/share-a-run-report)
- [Compare Runs](https://docs.testomat.io/project/runs/compare-runs)
