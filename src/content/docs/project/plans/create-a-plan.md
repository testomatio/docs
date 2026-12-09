---
title: Create a Plan
description: Create a manual, automated, or mixed test plan in Testomat.io, add a title, a description, and tests, create a plan while you launch a run, and edit a plan later.
type: article
url: https://docs.testomat.io/project/plans/create-a-plan
head:
  - tag: meta
    attrs:
      name: keywords
      content: create test plan, new plan, edit plan, plan description, All tests, New Test Plan, unsaved changes, Testomat.io
---

A plan needs a type, a title, and tests. Everything else is optional, and you can change it all later.

1. Go to the **Plans** page.
2. Click **New** at the top right.
3. Select the plan type. To choose, see [Plan Types](https://docs.testomat.io/project/plans/plan-types).
4. Type a name in **Title**.
5. Optional: click **Add description** and write what the plan is for.
6. Select the tests. To add every test of the project, click **All tests**.
7. Click **Save**.

![The New menu on the Plans page with Manual tests, Automated test runs on CI, and Mixed automated & manual tests](./images/create-a-plan/1-new-plan-options.png)

The plan appears on the tab of its type, for example **Manual**. The title is the only required field, so Testomat.io asks for it before it saves the plan.

![The New Plan panel with the Title, Add description, the collection, and the include and exclude filters](./images/create-a-plan/2-new-plan-form.png)

The panel has two tabs: **Filters**, where you choose the tests, and **Matched tests**, where you check them. To choose tests with filters, see [Select Tests with Collections](https://docs.testomat.io/project/plans/select-tests-with-collections).

## Create a Plan While Launching a Run

You can also create a plan on the **Runs** page, in the middle of launching a run.

1. In the new run panel, open the **Test plan** tab.
2. Click **New Test Plan**.
3. Fill in the plan the same way and save it.

The new plan is selected for the run right away.

## Edit a Plan

1. Open the plan.
2. Click **Edit**.
3. Change the title, the description, or the tests.
4. Click **Save**.

If you close the panel before you save, Testomat.io asks what to do. Click **Save changes** to keep your changes, or **Discard** to drop them.

To let AI write the description for you, see [View a Plan](https://docs.testomat.io/project/plans/view-a-plan#let-ai-write-the-description).

## Next Steps

- [Select Tests with Collections](https://docs.testomat.io/project/plans/select-tests-with-collections)
- [Launch a Run from a Plan](https://docs.testomat.io/project/plans/launch-a-run-from-a-plan)
