---
title: Plan Types
description: The three types of test plans in Testomat.io - manual, automated, and mixed - how to add automated tests to a manual plan, and what generated plans are.
type: article
url: https://docs.testomat.io/project/plans/plan-types
head:
  - tag: meta
    attrs:
      name: keywords
      content: test plan types, manual plan, automated plan, mixed plan, Run Automated as Manual, generated plans, Custom Selection, Testomat.io
---

Every plan has a type. The type decides which tests go into the plan and who runs them. You pick it when you create the plan.

| Type | In the **New** menu | Tests in the plan | Who runs them |
| --- | --- | --- | --- |
| **Manual** | **Manual tests** | Manual tests | Testers, who set the results in Testomat.io |
| **Automated** | **Automated test runs on CI** | Automated tests | Your CI or the command line. The results arrive on their own |
| **Mixed** | **Mixed automated & manual tests** | Manual and automated tests | Testers run the manual tests, and CI runs the automated ones |

All results of a run go to one report. To learn how each type of run works, see [Manual, Automated, and Mixed Runs](https://docs.testomat.io/project/runs/run-types).

## Add Automated Tests to a Manual Plan

A manual plan holds only manual tests. To check automated tests by hand too, for example while CI is down, turn on **Run Automated as Manual**.

1. Open the manual plan.
2. Click **Edit**.
3. Turn on **Run Automated as Manual**.
4. Select the automated tests.
5. Click **Save**.

![The Run Automated as Manual toggle in the Edit Plan panel](./images/plan-types/1-run-automated-as-manual.png)

Testers then run these tests like any manual test and set the results by hand. The toggle is also in the **New Plan** panel, so you can turn it on right away.

## Generated Plans

When you launch a run with **Select tests** instead of a plan, Testomat.io saves your selection as a generated plan. In the run, this plan shows as **Custom Selection**.

Generated plans stay out of the main list, so it stays tidy. To see them, open the **Generated** tab on the **Plans** page.

![The Generated tab on the Plans page with the list of generated plans](./images/plan-types/2-generated-plans-tab.png)

:::note

Testomat.io deletes a generated plan 90 days after it's created.

:::

## Next Steps

- [Create a Plan](https://docs.testomat.io/project/plans/create-a-plan)
- [Select Tests with Collections](https://docs.testomat.io/project/plans/select-tests-with-collections)
- [Manual, Automated, and Mixed Runs](https://docs.testomat.io/project/runs/run-types)
