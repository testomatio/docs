---
title: Edit a Launched Run
description: Change a Testomat.io run that is already in progress - assignees, title, environment, and description, add tests from the tree or a plan, remove tests and bring them back, refresh the structure, and edit a test from inside the run.
type: article
url: https://docs.testomat.io/project/runs/edit-a-launched-run
head:
  - tag: meta
    attrs:
      name: keywords
      content: edit run, add tests to run, add from plan, remove test from run, manually removed tests, refresh structure, edit test in run, mixed run, Testomat.io
---

Plans change while you test. You can update a run that is already in progress: add tests, remove the ones that don't belong, or fix a test's text, without starting over.

## Change the Run

1. Go to the **Runs** page.
2. Open the unfinished run.
3. Click **Edit**.
4. On the **Edit manual run** page, make your changes (see the table below).
5. Click **Save**.

![The Edit button in an unfinished run](./images/edit-a-launched-run/1-edit-button-in-run.png)

![The Edit manual run page](./images/edit-a-launched-run/2-edit-unfinished-run.png)

The run ID shows next to the page title.

| Field or button | What you can do |
| --- | --- |
| **Assign to** | Add or remove testers. Use **Assign tests manually**, **Select All**, or **Remove assign users**. See [Assign Testers in a Run](https://docs.testomat.io/project/runs/assign-testers-in-a-run). |
| **Title** | Rename the run. |
| **Environment** | Set the environment for the run. |
| **Description** | Update the context for the testers. |
| **details** | See where the tests of the run come from. |
| **All tests in run** | See every test in the run. |
| **New added tests** | See the tests you add in this edit. |
| **Add from plan** | Add the tests of a plan. |
| **Add tests** | Add tests from the test tree. |

If the run's tests no longer match the test plan, you see the message "They are out of sync with the test plan". Click **Update tests** to bring them in line.

The same steps work for a mixed run. There, the test tree lists both manual and automated tests.

## Add Tests

1. On the **Edit manual run** page, click **Add tests**.
2. Find the tests with the filters on the left or with **Search**.
3. Select the tests or suites.
4. Click **Add # tests**, for example **Add 2 tests**.
5. Click **Save**.

![The Add tests to run window with tests marked Already in run](./images/edit-a-launched-run/3-tests-already-in-run.png)

The new tests show on the **New added tests** tab, ready for results.

Tests that are already in the run are marked **Already in run**, and you can't select them again, so the run has no duplicates. To add automated tests to a manual run, turn on **Run Automated as Manual**. You can add tests from a plan and single tests in the same edit.

A data-driven test shows one row for each example, with the data of that example. The **New added tests** and **All tests in run** counters count these rows. If you remove any row of a newly added data-driven test, Testomat.io removes the whole test with all its examples.

## Remove a Test and Bring It Back

Removing a test from a run doesn't delete it from the project.

1. On the **Edit manual run** page, open **All tests in run**.
2. Click **×** next to the test or suite.
3. Click **Save**.

To bring the test back, add it again with **Add tests** and click **Save**.

The **details** link shows every test you removed by hand under **Manually removed tests**.

![Manually removed tests in the Configuration details window](./images/edit-a-launched-run/4-configuration-details.png)

## Refresh the Structure

If you moved, added, or removed tests on the **Tests** page while the run was open, refresh the run to see the change:

1. Click the extra menu (`⋯`) above the test list in the run.
2. Select **Refresh structure**.

## Edit a Test Inside the Run

1. Open the run and click the test.
2. Click the extra menu (`⋯`) of the test.
3. Select **Edit**.
4. Change the title or description.
5. Click **Save**.

![Edit in the extra menu of a test in the run](./images/edit-a-launched-run/5-edit-test-in-run.png)

:::note

You can edit only tests that are still **Pending**.

:::

The test is updated in the project too, and the change shows in the test's history. See [Test History in a Run](https://docs.testomat.io/project/runs/test-history-in-a-run).

## If This Doesn't Work

If the progress of the run changes a lot after you add tests, for example from 80% to 6%, refresh the run:

1. Click the extra menu (`⋯`) above the test list in the run.
2. Select **Refresh structure**.

The progress and the counters are recounted for all tests in the run.

If the progress still looks wrong, send a screenshot of the progress bar and the status counters to our support team.

## Next Steps

- [Pause and Finish a Run](https://docs.testomat.io/project/runs/pause-and-finish-a-run)
- [Launch Tests from the Tests Page](https://docs.testomat.io/project/runs/launch-tests-from-the-tests-page)
