---
title: Launch a Manual Run
description: Create a manual run from the Runs page in Testomat.io - pick the tests, set the assignees, title, RunGroup, and environment, run it as a checklist, and launch it or save it for later.
type: article
url: https://docs.testomat.io/project/runs/launch-a-manual-run
head:
  - tag: meta
    attrs:
      name: keywords
      content: manual run, launch run, new manual run, test plan, select tests, run as checklist, save run, scheduled run, Testomat.io
---

A manual run is where testers go through tests one by one and mark each result. The **Runs** page gives you the full setup: which tests go in, who runs them, and in which environment.

## Launch the Run

1. Go to the **Runs** page.
2. Click **New**.
3. Select **New manual test run**.
4. In the **New Manual Run** panel, pick the tests (see [Pick the Tests](#pick-the-tests)).
5. Fill in the settings you need (see [Set Up the Run](#set-up-the-run)).
6. Click **Launch**.

![New manual test run in the New dropdown on the Runs page](./images/launch-a-manual-run/1-manual-run-dropdown.png)

![The New Manual Run panel with the run settings and the test selection tabs](./images/launch-a-manual-run/2-new-manual-run.png)

The run opens, and you can start setting results right away.

## Pick the Tests

The **Select tests** tab opens first. You use one tab at a time.

| Tab | What goes into the run |
| --- | --- |
| **Select tests** | Tests you pick from the tree, with search, filters, and collections. See [Select Tests with Collections](https://docs.testomat.io/project/plans/select-tests-with-collections). |
| **Test plan** | The tests from one or several plans. You can also create a new plan here. |
| **All tests** | Every manual test in the project. |
| **Without tests** | Nothing yet. You add tests to the run later. |

## Set Up the Run

Every setting is optional. Fill in only what helps your team.

| Setting | What it does |
| --- | --- |
| **Assign more users** | Adds the testers who will run the tests. You are the manager of the run. See [Assign Testers in a Run](https://docs.testomat.io/project/runs/assign-testers-in-a-run). |
| **Set milestone** | Links the run to a milestone. See [Milestones](https://docs.testomat.io/advanced/milestones/). |
| **Set labels** | Adds labels to the run. |
| **Title** | Names the run. Without a title, the run is named by date and time. |
| **Rungroup** | Puts the run into a RunGroup, for example a sprint or a release. See [Add Runs to a RunGroup](https://docs.testomat.io/project/runs/add-runs-to-a-rungroup). |
| **Set environment for execution** | Sets one or more environments. See [Run Tests in Multiple Environments](https://docs.testomat.io/project/runs/run-tests-in-multiple-environments). |
| **Description** | Adds context for the testers. After the launch, AI can write it for you. See [Generate a Run Description](https://docs.testomat.io/advanced/ai-powered-features/ai-for-runs/#generate-a-run-description). |
| **Run as checklist** | Hides test descriptions. See [Run Tests as a Checklist](#run-tests-as-a-checklist). |

## Save the Run for Later

To prepare a run now and start it later, click **Save** instead of **Launch**.

The run waits in the **Scheduled** state, with a schedule icon and all its settings. When it's time, open it and click **Start**. This works well for release regression and planned test cycles.

**Cancel** closes the panel without saving.

## Run Tests as a Checklist

Checklist mode hides the test descriptions, so experienced testers see only the titles and move faster.

1. In the **New Manual Run** panel, turn on **Run as checklist**.
2. Click **Launch**.

The run title shows **(Checklist)**. To read the description of one test during the run, click the extra menu (`⋯`) of the test and select **Toggle Description**.

![Toggle Description in the extra menu of a test in a checklist run](./images/launch-a-manual-run/3-toggle-description.png)

## Next Steps

- [Set Test Results](https://docs.testomat.io/project/runs/set-test-results)
- [Assign Testers in a Run](https://docs.testomat.io/project/runs/assign-testers-in-a-run)
- [Launch Tests from the Tests Page](https://docs.testomat.io/project/runs/launch-tests-from-the-tests-page)
