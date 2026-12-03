---
title: Launch a Mixed Run
description: Run manual and automated tests together in one Mixed Run in Testomat.io - choose CI or local CLI execution, launch from the Tests or Runs page, configure the run, and finish it with one report.
type: article
url: https://docs.testomat.io/project/runs/launch-a-mixed-run
head:
  - tag: meta
    attrs:
      name: keywords
      content: mixed run, manual and automated tests, CI build, CI profile, CLI, mixed plan, release testing, unified report, Testomat.io
---

A mixed run puts manual and automated tests into one run. Testers work through the manual tests in the UI, while the automated tests run on CI or on your machine. All results land in one report, which is handy for release checks that need both.

![Diagram: How a mixed run works - Launch Mixed Run → manual tests in the UI + automated tests via CI or CLI → one Run report → Finish Run](./images/launch-a-mixed-run/diagram.png)

## Choose How Automated Tests Run

| Execution type | Automated tests run | What you need | Good for |
| --- | --- | --- | --- |
| **On CI** | In your CI pipeline, which starts on launch | A configured [CI profile](https://docs.testomat.io/integrations/continuous-integration/) | Regression and build checks |
| **Without CI** | On your machine, through the Testomat.io CLI | Nothing extra | Early automation, local debugging |

## Launch from the Tests Page

Use this for a quick run of a few suites or tests.

1. Go to the **Tests** page.
2. Select the suites or tests, and click **Run** in the bottom panel.
3. In the **Launch Run** window, open the **Mixed Run** tab.
4. To run the automated tests on CI, click **enable CI build** and pick a CI profile. Skip this step to run them on your machine.
5. Click **Launch Run**.

![The Mixed Run tab in the Launch Run window, without a CI build](./images/launch-a-mixed-run/1-create-mixed-run.png)

The window shows how many tests go into the run. Without a CI build, you see the message "No build will be triggered": you start the automated tests yourself (see [Execute the Run Without CI](#execute-the-run-without-ci)).

## Launch from the Runs Page

Use this when you need a test plan, assignees, or environments.

1. Go to the **Runs** page.
2. Click **New**.
3. Select **New mixed manual & automated**.
4. Under **1. Set up manual tests**, fill in the settings you need: **Title**, **Rungroup**, **Set environment for execution**, **Run as checklist**, and **Description**. They work the same as in a [manual run](https://docs.testomat.io/project/runs/launch-a-manual-run#set-up-the-run).
5. Under **2. Set up automated tests**, choose where the automated tests run:
   - To run them on CI, turn on **CI build**, select the **Profile**, and check the **Configuration** values, such as `ref`.
   - To run them on your machine, leave **CI build** off.
6. Pick the tests on one of the tabs (see the table below).
7. Click **Launch**, or click **Save** to launch the run later.

![New mixed manual & automated in the New dropdown](./images/launch-a-mixed-run/2-run-mixed-run-in-runs.png)

![The New Mixed Run panel with manual and automated test settings](./images/launch-a-mixed-run/3-new-mixed-run-menu.png)

![CI build turned on, with the Profile and its Configuration values](./images/launch-a-mixed-run/4-run-auto-tests-on-ci.png)

To see every value of the CI profile, click **See config values**.

| Tab | What goes into the run |
| --- | --- |
| **Select tests** | Tests you pick from the tree, with search and filters |
| **Test plan** | One plan. A mixed run takes only one. |
| **All tests** | Every manual and automated test in the project |
| **Without tests** | Nothing yet. You add tests later. |

## Execute the Run on CI

The pipeline starts as soon as you launch, and automated results arrive in the run on their own. Meanwhile, set results for the manual tests in the UI, then click **Finish Run**.

## Execute the Run Without CI

Without CI, you start the automated tests from your terminal. The run gives you the command.

1. Open the run.
2. Click **Automated tests must be launched** at the top.
3. Copy the command next to **Run tests via Testomat.io reporter**.
4. Paste it into your terminal, in your project folder, and run it.

![The command for reporting automated tests to this run](./images/launch-a-mixed-run/5-reporter-command.png)

Example command:

`TESTOMATIO_RUN={Run_ID} TESTOMATIO={Project Reporting API key} npx @testomatio/reporter run "npx codeceptjs run" --filter "testomatio:plan={Plan_ID}"`

The CLI runs the automated tests and sends the results into this run. Then finish the run:

1. [Set results](https://docs.testomat.io/project/runs/set-test-results) for the manual tests.
2. Check the automated results, and change any of them if you need to.
3. Click **Finish Run**.

Done. Manual and automated results are now in one report.

## Next Steps

- [Edit a Launched Run](https://docs.testomat.io/project/runs/edit-a-launched-run)
- [Relaunch a Run](https://docs.testomat.io/project/runs/relaunch-a-run)
- [Run Report](https://docs.testomat.io/project/runs/run-report)
