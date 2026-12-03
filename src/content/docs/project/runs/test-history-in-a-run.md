---
title: Test History in a Run
description: See everything that happened to a test during a Testomat.io run - each result, message, and status change, plus who edited the test and when.
type: article
url: https://docs.testomat.io/project/runs/test-history-in-a-run
head:
  - tag: meta
    attrs:
      name: keywords
      content: test history, result history, status changes, edit history, manual run, Testomat.io
---

A test's result can change several times in one run: failed, retested, passed. The history keeps every step, so you can see how the test got to its final result before you finish the run.

## View the History

1. Open the run.
2. Click a test. Its last changes show under the result.
3. Click the arrow under the list to see the full history.

![The result history under a test, with the arrow that opens the full list](./images/test-history-in-a-run/1-view-expand-historye.png)

Each entry shows the result, the message, who set it, and when. The newest entry is at the top.

## See Edits to the Test

When someone changes a test's title or description during the run, the history shows it too, for example "title changed by" and the user's name, with the date.

![A title change in the test history](./images/test-history-in-a-run/2-test-data-changes.png)

To edit a test during a run, see [Edit a Test Inside the Run](https://docs.testomat.io/project/runs/edit-a-launched-run#edit-a-test-inside-the-run).

:::note

The history is available while the run is in progress.

:::

## Next Steps

- [Pause and Finish a Run](https://docs.testomat.io/project/runs/pause-and-finish-a-run)
- [Run Report](https://docs.testomat.io/project/runs/run-report)
