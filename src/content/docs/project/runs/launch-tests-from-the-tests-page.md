---
title: Launch Tests from the Tests Page
description: Start a run from the Tests page in Testomat.io without switching views - add one or several tests to an ongoing run, or launch one suite or several suites at once.
type: article
url: https://docs.testomat.io/project/runs/launch-tests-from-the-tests-page
head:
  - tag: meta
    attrs:
      name: keywords
      content: add test to run, ongoing run, run suite, run several suites, multi-select, Tests page, Testomat.io
---

You don't have to leave the **Tests** page to run tests. From here, you can add tests to a run that is already in progress, or start a new run for the suites you are looking at.

## Add a Test to an Ongoing Run

1. Go to the **Tests** page.
2. Open the test.
3. Click the extra menu (`⋯`) at the top right.
4. Select **Add to Run**.
5. Select the unfinished run.
6. Click **Add to Run**.

![Add to Run in the extra menu of a test](./images/launch-tests-from-the-tests-page/1-add-test-to-run.png)

The test shows up in the run, ready for a result.

To add a whole suite, open the suite, click its extra menu (`⋯`), and select **Add to Run**.

To add several tests at once:

1. Select the tests in the tree.
2. Click the extra menu (`⋯`) in the bottom panel.
3. Select **Add to Run**.

![Add to Run in the extra menu of the bottom panel](./images/launch-tests-from-the-tests-page/2-add-multiselected-tests.png)

:::note

You can also add tests from inside the run. See [Edit a Launched Run](https://docs.testomat.io/project/runs/edit-a-launched-run).

:::

## Run a Suite

1. Go to the **Tests** page.
2. Open the suite.
3. Click the extra menu (`⋯`).
4. Select **Run Tests**.
5. In the **Launch Run** window, click **Launch Run**.

![Run Tests in the extra menu of a suite](./images/launch-tests-from-the-tests-page/3-run-tests-in-suite.png)

The run opens with every test from the suite.

## Run Several Suites

1. Go to the **Tests** page.
2. Select the suites you need to run.
3. Click **Run** in the bottom panel.
4. On the **Run manually** tab of the **Launch Run** window, click **Launch Run**.

To add a RunGroup or an environment, click **Advanced settings** in the **Launch Run** window before you launch.

:::note

With [Continuous Integration](https://docs.testomat.io/integrations/continuous-integration/) set up, the same window also has the **Run in CI** and **Mixed Run** tabs. See [Launch a Mixed Run](https://docs.testomat.io/project/runs/launch-a-mixed-run).

:::

## Next Steps

- [Launch a Manual Run](https://docs.testomat.io/project/runs/launch-a-manual-run)
- [Set Test Results](https://docs.testomat.io/project/runs/set-test-results)
