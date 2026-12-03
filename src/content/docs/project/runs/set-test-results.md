---
title: Set Test Results
description: Mark tests as passed, failed, or skipped in a Testomat.io manual run - mark each step, add a result message and a custom status, attach evidence, and set one result for many tests at once.
type: article
url: https://docs.testomat.io/project/runs/set-test-results
head:
  - tag: meta
    attrs:
      name: keywords
      content: test result, passed, failed, skipped, step execution, test steps, result message, attachments, evidence, bulk result, multi-select, manual run, Testomat.io
---

In a manual run, you mark each test with what actually happened. Add a message and a screenshot where it helps, and the next person who reads the report won't have to guess.

## Set a Result

1. Click a test in the run.
2. Click **PASSED**, **FAILED**, or **SKIPPED**.
3. Optional: pick a custom status under the buttons. See [Custom Statuses](https://docs.testomat.io/project/runs/custom-statuses).
4. Optional: type a message in the **Result message** field.

![A passed result with a custom status and a result message](./images/set-test-results/1-test-results-in-run.png)

The result is saved right away. The test's dot in the list changes color, and the result shows in the history under the test, with who set it and when.

| Result | Use it when |
| --- | --- |
| **PASSED** | The test met its expected result |
| **FAILED** | The test did not meet its expected result |
| **SKIPPED** | The test was not executed |

:::note

Hotkeys help you move faster: **Cmd + Enter** for passed, **Cmd + U** for failed, and **Cmd + I** for skipped.

:::

## Mark Each Step

A test with ten steps that failed on step seven tells a different story than "failed". If the test has steps, mark them as you go:

1. Click a test that has steps.
2. Click each step to mark it:
   - once for **Passed**
   - twice for **Failed**
   - three times for **Skipped**
3. Set the result for the whole test.

![Steps marked as passed, failed, and skipped in a manual run](./images/set-test-results/2-marking-steps.png)

Each step now carries its own mark, so the report shows exactly where the test began to fail.

## Attach Evidence

A screenshot or a log shows what you saw. Under the **Result message** field, click **Browse a file**, or drop the file there.

![The file area under the Result message field](./images/set-test-results/3-add-attachment.png)

The files show under the file area, with view and sort icons above them.

![Attached files with the view and sort icons](./images/set-test-results/4-attachments-attached.png)

| To | Do this |
| --- | --- |
| Change how files look | Pick **Large Thumbnails**, **Small Thumbnails**, **Grid View**, or **List View** |
| Sort files | Use the sort icons: **Sort by ID** (upload order, the default) or **Sort by date** (oldest first) |
| Open a file | Choose **Open and fit to width**, or open it **Full screen** |
| Delete a file | Click the **trash** icon, then **OK** |

Your view and sort choices are remembered in this browser.

## Set One Result for Many Tests

1. Click the **Multi-Select** icon next to the run title.
2. Select the tests.
3. In the bottom panel, click **PASSED**, **FAILED**, or **SKIPPED**.

![The bottom panel with 3 tests selected and the result buttons](./images/set-test-results/5-result-for-multiselect.png)

Every selected test gets the same result. The bottom panel also has buttons to add a message, link a defect, and remove the selected tests from the run.

## Next Steps

- [Pause and Finish a Run](https://docs.testomat.io/project/runs/pause-and-finish-a-run)
- [Custom Statuses](https://docs.testomat.io/project/runs/custom-statuses)
- [Run Report](https://docs.testomat.io/project/runs/run-report)
