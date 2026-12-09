---
title: Run Automated Tests Manually
description: Execute automated tests by hand in a manual run in Testomat.io - turn on Run Automated as Manual on the Runs page, in a test plan, or in a run that is already in progress.
type: article
url: https://docs.testomat.io/project/runs/run-automated-tests-manually
head:
  - tag: meta
    attrs:
      name: keywords
      content: run automated as manual, automated tests manually, manual run, test plan, edit run, Testomat.io
---

Sometimes an automated test can't run on its own: the pipeline is down, the code is broken, or a release can't wait. You can put automated tests into a manual run and check them by hand.

The **Run Automated as Manual** toggle does this. It shows the automated tests in the test tree, so you can select them for a manual run.

## Run from the Runs Page

1. Go to the **Runs** page.
2. Click **New**.
3. Select **New manual test run**.
4. On the **Select tests** tab, turn on **Run Automated as Manual**.
5. Select the automated tests. Use search, filters, or expand the suites.
6. Click **Launch**.

![Automated tests selected with Run Automated as Manual turned on](./images/run-automated-tests-manually/1-run-autmated-as-manual.png)

The run opens with your automated tests. Set their results the same way as for manual tests.

## Run from a Test Plan

If you check the same automated tests by hand often, save them in a plan. Turn on **Run Automated as Manual** in a manual plan, and every run of that plan includes them. See [Add Automated Tests to a Manual Plan](https://docs.testomat.io/project/plans/plan-types#add-automated-tests-to-a-manual-plan).

## Add to a Run in Progress

You can also add automated tests to a manual run that is already in progress.

1. Open the run and click **Edit**.
2. Click **+ Add tests**.
3. Turn on **Run Automated as Manual**.
4. Select the tests and click **Add tests**.
5. Click **Save**.

![The Add tests to run window with filters and tests marked Already in run](./images/add-tests-window.png)

The tests show up on the **New added tests** tab, ready for results. See [Edit a Launched Run](https://docs.testomat.io/project/runs/edit-a-launched-run).

## Next Steps

- [Set Test Results](https://docs.testomat.io/project/runs/set-test-results)
- [Launch a Mixed Run](https://docs.testomat.io/project/runs/launch-a-mixed-run)
