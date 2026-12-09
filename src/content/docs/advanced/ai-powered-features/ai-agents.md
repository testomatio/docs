---
title: AI Agents
description: Discover Testomat.io’s AI Agents — intelligent tools designed to automate test management tasks like identifying flaky tests, enhancing descriptions, and converting projects to BDD. Learn how these agents help optimize your test suites, improve traceability, and reduce manual effort across large-scale testing projects.
type: article
url: https://docs.testomat.io/advanced/ai-powered-features/ai-agents
head:
  - tag: meta
    attrs:
      name: keywords
      content: Testomat.io, AI Agents, AI-powered test management, flaky test detection, test description improvement, BDD conversion, automated test optimization, test lifecycle automation, Pulse integration, test cleanup, behavior-driven development, automated QA workflows, test labeling, requirement traceability, AI in software testing, test intelligence
---

AI Agents take care of routine work across the whole project: they analyze your tests, add labels, rewrite descriptions, or build a BDD version of the project in one go.

![AI Agents grouped by what they do: Analyze, Label, Rewrite, and Create, with where each result appears](./images/ai-agents-overview.png)

:::note

AI Agents are available on the **Enterprise plan**.

:::

## Deep Analyze

Deep Analyze audits your project and shows whether it's ready for a release. It checks execution status, stability, and coverage, maps tests to modules and features, and finds missing, never-run, and placeholder tests. It also points out gaps in business logic, security, and performance testing, and suggests how to close them.

### Launch Deep Analyze

1. Open the **Tests** page.
2. Click the **⋯** button in the top-right corner, the last one next to **Chat with Tests**.
3. Select **AI Agents**.
4. In the **Agents** window, select **Deep Analyze** in the list on the left. Its parameters open on the right.
5. Set the parameters, or keep the defaults.
6. Click **Launch Agent**.

![The Tests page menu with AI Agents selected](./images/ai-agents-menu.png)

If the agent already ran in the last day, Testomat.io offers to open that result first. Click **Launch Anyway** to start a new run.

![The Agents window with Deep Analyze selected and its parameters](./images/deep-analyze-parameters.png)

| Parameter | What it does |
| --- | --- |
| **Period (days)** | How many days of test history to analyze. 14 by default, up to 365. |
| **Scope to suite** | Analyzes only one folder or suite and everything inside it. |
| **Filter by label** | Focuses on tests with this label or custom field. |
| **Filter by milestone** | Focuses on tests assigned to this milestone. |
| **Min tests in suite** | Skips suites with fewer tests than this number. 5 by default. |
| **Additional instructions** | Tells the agent what to focus on, for example "Focus on payment flows and ignore onboarding tests". |

On a large project, the analysis can take a while. You can close the window and find the result later in **Insights**.

## Label Tests

These agents find tests that need your attention and mark them, so you can filter by the label or status and review them.

| Agent | Marks the test as | Which tests |
| --- | --- | --- |
| **Mark Flaky Tests** | **Flaky** label | Tests that pass and fail without code changes, as detected by Analytics. To change the detection rules, see **Analytics Settings**. |
| **Mark Failed Tests** | **Failed** label | Tests that failed every time over the past month. |
| **Auto Detach Automated Tests** | **Detached** status | Automated tests that haven't run in the last 45 days. |

![Tests with the Flaky label](./images/Marked_Flaky.png)

Detached tests stay in the project, so you can decide whether you still need them.

![Automated tests marked as Detached](./images/Detached_automated_tests.png)

## Rewrite Tests

These agents work on many tests at once, so you don't have to edit them one by one.

| Agent | What it changes |
| --- | --- |
| **Improve Test Descriptions** | Formats every description with Markdown, such as lists, emphasis, and separate steps and results, and fixes grammar and punctuation. The meaning stays the same. |
| **Write Descriptions from Code** | Reads the code of automated tests that have no description and writes one for each. |
| **Transform Project to BDD** | Rewrites every test in Gherkin format with Given/When/Then steps and puts them in a new project. |

![A test description formatted by Improve Test Descriptions](./images/Improve_test_description.png)

## Undo Agent Changes

Every change an agent makes to your tests is recorded in **Pulse**. To undo it, open Pulse, find the change, and click **Rollback**. See [Pulse](https://docs.testomat.io/project/pulse).

## Next Steps

- [AI Insights](https://docs.testomat.io/advanced/ai-powered-features/ai-insights)
- [AI for Suites and Folders](https://docs.testomat.io/advanced/ai-powered-features/ai-for-suites)
- [AI Skills](https://docs.testomat.io/advanced/ai-powered-features/ai-skills)
