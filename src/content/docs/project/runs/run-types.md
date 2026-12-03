---
title: Manual, Automated, and Mixed Runs
description: The three run types in Testomat.io - manual, automated, and mixed - who executes the tests in each, what each one needs, and where to start a run.
type: article
url: https://docs.testomat.io/project/runs/run-types
head:
  - tag: meta
    attrs:
      name: keywords
      content: test run, manual run, automated run, mixed run, run types, CI, CLI, Testomat.io
---

A run is one execution of a set of tests. It collects every result in one report, so you can see what passed, what failed, and what is still waiting.

Testomat.io has three run types. They differ in who executes the tests and where the results come from.

![Diagram: Three run types, one report - Manual (executed in the UI), Automated (executed via CI or CLI), Mixed (both) all lead into one Run report](./images/run-types/diagram.png)

| Run type | Who executes the tests | Results come from | What you need |
| --- | --- | --- | --- |
| **Manual** | A tester, in the Testomat.io UI | Results you set for each test | Nothing extra |
| **Automated** | Your test framework | The Testomat.io reporter, from CI or your machine | Imported tests and the reporter set up |
| **Mixed** | Both - testers in the UI, the framework via CI or CLI | One report for both kinds of tests | A CI profile, or the CLI on your machine |

Automated tests can also be executed by hand inside a manual run. This helps when the automation is broken or not ready yet. See [Run Automated Tests Manually](https://docs.testomat.io/project/runs/run-automated-tests-manually).

## Two Places to Start a Run

| Start from | Best for |
| --- | --- |
| **Tests** page | A quick launch of a few tests or suites, with almost no setup |
| **Runs** page | A full setup - test plans, assignees, environments, RunGroups, or saving the run for later |

On the **Runs** page, every run starts from the **New** button.

![The New dropdown on the Runs page with the run types](./images/run-types/1-run-types-dropdown.png)

:::note

When your project has a [CI connection](https://docs.testomat.io/integrations/continuous-integration/), the **New** dropdown also shows **New automated tests run on CI**.

:::

## Next Steps

- [Launch a Manual Run](https://docs.testomat.io/project/runs/launch-a-manual-run)
- [Launch a Mixed Run](https://docs.testomat.io/project/runs/launch-a-mixed-run)
- [Report Automated Tests](https://docs.testomat.io/project/runs/report-automated-tests)
