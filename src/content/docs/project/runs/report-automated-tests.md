---
title: Report Automated Tests
description: Send automated test results to Testomat.io - choose between test management and reporting-only use, import tests first, set up the reporter for your framework, launch automated tests on CI, and pass suite IDs to CI.
type: article
url: https://docs.testomat.io/project/runs/report-automated-tests
head:
  - tag: meta
    attrs:
      name: keywords
      content: automated tests, run report, test reporter, import tests, unmatched tests, TESTOMATIO_CREATE, run on CI, CI profile, CI suite IDs, Testomat.io
---

Run your automated tests as usual, and Testomat.io turns the results into a run report you can read in real time.

![Diagram: From code to run report - import tests → add the reporter → run the command → the run appears on the Runs page → report](./images/report-automated-tests/diagram.png)

## Choose How You Use Testomat.io

| Use it as | Import tests first? | What you get |
| --- | --- | --- |
| **Test management system** (recommended) | Yes | Every result is attached to its test, with history over time |
| **Reporting tool** | No - run with `TESTOMATIO_CREATE=1` | Tests are created from the results; no shared history with manual tests |

As a test management system, Testomat.io matches every result to a test you imported. Each test then keeps its own list of runs.

![The Runs tab of a test with the runs it took part in](./images/report-automated-tests/1-test-linked-to-runs.png)

A result with no matching test is marked **Unmatched**, and no new test is created. This protects you from duplicates and from tests reported by mistake. Start with [Import Tests from Source Code](https://docs.testomat.io/project/import-export/import/import-tests-from-source-code).

:::note

JUnit XML reports are the exception: every test in the XML file is created automatically.

:::

## Set Up the Reporter

1. Go to the **Runs** page.
2. Click **New**.
3. Select **Report automated tests**.
4. In the **Enable Test Run Report** panel, check the **Test Framework**. It comes from your project settings. To change it, click **Project Settings**.
5. Select your **Language**.
6. Follow the **Setup** instructions: install the reporter package and add the reporter to your config file.
7. Select your operating system, then copy the command and run it in your terminal, from your project folder.

![Report automated tests in the New dropdown](./images/report-automated-tests/2-report-auto-tests.png)

![The Enable Test Run Report panel with the framework, language, and setup steps](./images/report-automated-tests/3-autotest-reporter-setup.png)

A new run appears on the **Runs** page, and results fill in while the tests are running.

You can name the report with `TESTOMATIO_TITLE`, set environments with `TESTOMATIO_ENV`, put the run into a RunGroup, and more. See [Testomat.io reporter options](https://docs.testomat.io/test-reporting/pipes/testomatio).

## Launch Automated Tests on CI

With a [CI connection](https://docs.testomat.io/integrations/continuous-integration/), you can start the automated tests from Testomat.io. Your pipeline runs them, and the results come back to the run.

1. Go to the **Runs** page.
2. Click **New**.
3. Select **New automated tests run on CI**.
4. In the **Run automated tests in CI** panel, select the CI **Profile**.
5. Check the **Configuration** values, such as `ref`. To see every value of the profile, click **See config values**.
6. Select the tests.
7. Click **Launch**.

The pipeline starts, and the run appears on the **Runs** page.

## Pass Suite IDs to CI

You can pick which suites your CI runs. The suite IDs go to your CI as one list. Set it up once:

1. Add [grep by suites](https://docs.testomat.io/integrations/continuous-integration/#environment-configuration) to your CI workflow.
2. Go to **Settings** → **Continuous integration** and open your CI profile.
3. On the **Configuration** tab, add a `suite` line to **Configuration Variables**, for example `suite=[aab7227e, 8e7c6917, b509ba85]`.
4. Click **Save**.

![The suite variable in the Configuration Variables of a CI profile](./images/report-automated-tests/4-ci-config.png)

The suite IDs now appear in the **suite** field of the **Run automated tests in CI** panel.

![The suite field with suite IDs in the Run automated tests in CI panel](./images/report-automated-tests/5-suites-in-config.png)

:::note

Once you pick a suite linked to a CI configuration, you can add only suites from that same configuration.

:::

## Next Steps

- [Report Parallel Tests](https://docs.testomat.io/project/runs/report-parallel-tests)
- [Debug Failed Automated Tests](https://docs.testomat.io/project/runs/debug-failed-automated-tests)
- [Continuous Integration](https://docs.testomat.io/integrations/continuous-integration/)
