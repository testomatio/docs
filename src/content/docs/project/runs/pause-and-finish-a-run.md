---
title: Pause and Finish a Run
description: Pause a Testomat.io manual run and pick it up later without losing time or results, finish the run, and change a single result after the run is closed.
type: article
url: https://docs.testomat.io/project/runs/pause-and-finish-a-run
head:
  - tag: meta
    attrs:
      name: keywords
      content: pause run, resume run, finish run, change result, finished run, manual run, Testomat.io
---

A run doesn't have to happen in one sitting. You can pause it, come back later, finish it, and even correct a result after the run is closed.

## Pause a Run

1. Open the run.
2. Click the extra menu (`⋯`).
3. Select **Pause**.

The run gets the **Paused** status, and the timer stops. Every result you set stays as it is, and a pause icon marks the run in the list.

![A paused manual run with the Paused status](./images/pause-and-finish-a-run/1-paused-manual-run.png)

To continue, open the run and click **Start**. You're back on the execution screen, and the timer picks up where it stopped.

## Finish a Run

When every test has a result, click **Finish Run** at the top right. You can also select **Finish** in the run's extra menu on the **Runs** page.

![The Finish Run button in a manual run](./images/pause-and-finish-a-run/2-finish-run-button.png)

That's it. The run is closed, and its report is ready to share.

## Change a Result in a Finished Run

If a bug is fixed after the run is closed, update that one result instead of running the suite again.

1. Open the finished run.
2. Open the test you need to change.
3. Click **Change result**.
4. Pick the new result, and add a message that explains the change.
5. Click **Change result**.

![The Change result window with the new result and a message](./images/pause-and-finish-a-run/3-change-result.png)

The run updates right away. The result's history keeps every change: who made it, the new status, and the message, so the report shows how the result got there. A linked Jira issue syncs on its own.

## Next Steps

- [Run Report](https://docs.testomat.io/project/runs/run-report)
- [Relaunch a Run](https://docs.testomat.io/project/runs/relaunch-a-run)
