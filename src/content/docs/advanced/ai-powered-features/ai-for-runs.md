---
title: AI for Runs and Plans
description: Use AI on runs and plans in Testomat.io - summarize a run, describe a run or plan, group failures, explain a failed test, and get status reports for the project and RunGroups.
type: article
url: https://docs.testomat.io/advanced/ai-powered-features/ai-for-runs
head:
  - tag: meta
    attrs:
      name: keywords
      content: Testomat.io, AI, Run Summary, Run Statistics Analysis, Generate Description, run description, plan description, Clusterize Errors, Explain Failure, Runs Status Report, Rungroup Statistic Report, bug description
---

Use AI to understand your results faster and keep runs and plans well described. Every result opens in the AI window, see [Work with the AI Window](https://docs.testomat.io/advanced/ai-powered-features/#work-with-the-ai-window).

![AI along the run: prepare with plan and run descriptions, review the run, fix failures, and track trends](./images/ai-runs-overview.png)

## Summarize a Run

Get a short summary of a finished run: what failed, where the risks are, and what to do next.

1. Go to the **Runs** page and open a finished run.
2. Click **Run Summary** at the top right.

The summary opens as **Run Statistics Analysis** and is saved in **Insights**.

![The AI Assistant window with the Run Statistics Analysis and the Run Quick Summary](./images/run-summary-result.png)

## Generate a Run Description

Let AI describe your run. AI reads the run setup: the tests, the testers and how the tests are assigned to them, the environments, and the linked plan. Your team sees at a glance what the run covers, who tests it, and where. The run needs at least one test.

1. Open the run on the **Runs** page.
2. Click the **⋯** button next to **Run Summary**.
3. Select **Generate Description**.
4. Review the text in the **Generate Run Description** window.
5. Click **Save as Description**.

![The menu next to Run Summary with Generate Description](./images/generate-run-description-menu.png)

The description appears in the run summary, in the **Description** row.

You can also generate the description in two other places:

- On the **Details** page of a finished run, under the run description, click **Generate Description**.
- In the run edit form, click **Generate** next to the **Description** field.

## Group Failures by Cause

Let AI group the failures of an automated run by their cause, so you see the main reasons at once. This works for finished automated runs with 5 or more failed tests.

1. Go to the **Runs** page and open the run.
2. Click the **⋯** button next to **Run Summary**.
3. Select **Clusterize Errors**.

The menu is shown on the screenshot in [Generate a Run Description](#generate-a-run-description). Each cluster has a summary with a suggested fix, the affected tests, the error, and a category, for example Environment / Framework.

![The AI Assistant window with the first cluster of errors in an automated run](./images/clusterize-errors-result.png)

## Explain a Failed Test

Find out why one automated test failed. AI reads the error message, the stack trace, the test code, the logs, and the failure screenshot, then explains the cause and suggests a fix. The test needs an error message and a stack trace.

1. Go to the **Runs** page and open the run.
2. Click the failed test.
3. On the **Summary** tab of the test, click **Explain Failure**.
4. Read the explanation in the **Failure explained** window.

![The Explain Failure button next to the Failure section of a failed automated test](../../project/runs/images/debug-failed-automated-tests/1-stack-trace.png)

The same button is in the full run report. For a test without an error message, such as a skipped test, **Explain Failure** is greyed out.

The window shows the error first, then the **Explanation** of the cause and a suggested fix. To ask for more details, use the **Follow up** field.

![The Failure explained window with the error and the Explanation section](./images/failure-explained.png)

To read the failure yourself, see [Debug Failed Automated Tests](https://docs.testomat.io/project/runs/debug-failed-automated-tests).

## Generate a Bug Description

Let AI write the bug report when you raise a defect from a failed test. AI reads the test and its error and writes a summary, steps to reproduce, the actual result, and the expected result.

The project needs a connected issue tracker, such as Jira. Without it, the **Raise Defect** window has only the **Link existing defect** tab, and AI can't write a description.

1. Open the failed test:
   - in a run report, click the test, then click the **⋯** button at the top right and select **Raise Defect**;
   - in a manual run, click the **Raise Defect** icon (bug) at the top of the test.
2. In the **Raise Defect** window, select **Create new defect**.
3. Pick a template for the defect. The AI button stays greyed out until a template is selected.
4. Click **AI Suggested Bug Description**.
5. Review the description, change it if you need, and create the defect.

![The Raise Defect icon at the top of a failed test in a manual run](./images/raise-defect-manual-run.png)

AI adds its text to the **Description** field above the template. If the title is empty, Testomat.io fills it in as "Failure in '<test title>'".

When no tracker is connected, the window looks like this, and you can only link a defect that already exists:

![The Raise Defect window with only the Link existing defect tab and the Assign Defect button](./images/raise-defect-link-only.png)

The **New Defect** form on the **Defects** page doesn't have the AI button, because there's no failed test for AI to read. To learn more about defects, see [Defects](https://docs.testomat.io/project/defects).

## Generate a Plan Description

Let AI describe your test plan. AI reads the tests in the plan and writes what the plan is for, what it covers, and where the risks are. The plan needs at least one test.

1. Open the plan on the **Plans** page.
2. Click **Generate Description** at the top of the plan.
3. Review the text on the **Suggested Action** tab of the **Generate Plan Description** window.
4. Click **Save as Description**.

![The Generate Plan Description window with the suggested description and the Save as Description button](./images/generate-plan-description-result.png)

That's it. The description appears on the plan page, under the plan filter. Click **full view** to read all of it.

The new text replaces the current description of the plan. To see what the plan has now, open the **Current plan** tab.

## Runs Status Report

See how your recent runs are doing without opening each one. The report is useful for the team and for stakeholders. The project needs more than 5 runs.

The report shows:

- **Summary Overview** – pass rate, trends, and the main things to fix.
- **Test Area Stability** – how stable each feature area is.
- **Flaky & Failed Tests** – recurring failures and flaky behavior.
- **Execution Time Trends** – how test durations change over time.
- **Top Errors** – the most frequent failure messages.
- **Systematic Failures** – tests that fail again and again and may block key flows.
- **Note** – which runs the report is based on.

1. Go to the **Runs** page.
2. Click **Runs Status Report** at the top right.

![The AI Assistant window with the Project Runs Status Report](./images/runs-status-report-result.png)

## Rungroup Statistic Report

See how all the runs in a RunGroup are doing, for example across environments or test types. The RunGroup needs more than one run.

The report shows:

- **Run Execution Summary** – passed, failed, and skipped tests across all runs in the group.
- **Detailed Analytics by Run Status** – trends and key numbers for each run.
- **TOP Failed Tests** – the tests that failed most often.
- **AI-Powered Recommendations** – what to do to fix recurring issues.

1. Go to the **Runs** page and open the RunGroup.
2. Click **Rungroup Statistic Report**.

The report is saved in **Insights**. See [AI Insights](https://docs.testomat.io/advanced/ai-powered-features/ai-insights).

## Next Steps

- [Read a Run Report](https://docs.testomat.io/project/runs/run-report)
- [AI Insights](https://docs.testomat.io/advanced/ai-powered-features/ai-insights)
- [AI for Test Descriptions](https://docs.testomat.io/advanced/ai-powered-features/ai-for-tests)
