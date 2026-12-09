---
title: Edit, Merge, and Delete Steps
description: Find a step on the Testomat.io Steps page, edit it in all tests at once, add labels, merge similar steps into one, and delete one step or all unused steps.
type: article
url: https://docs.testomat.io/project/steps-snippets/edit-merge-and-delete-steps
head:
  - tag: meta
    attrs:
      name: keywords
      content: edit step, rename step, merge steps, delete step, Delete Unused Steps, step labels, Refresh Tests, used in tests, Testomat.io
---

A clean Steps Database makes tests easier to write. When you change a step here, Testomat.io updates every test that uses it, so you fix it once.

## Find a Step

1. Go to the **Steps** page.
2. Type the step in **Search**.

To see only steps with a label, click the label chip above the list, for example **To Review**. To see all steps again, click **Reset**. Each step shows how many tests use it, for example **Used in 2 tests**.

![The Steps page filtered by the To Review label, with the Reset button](./images/edit-merge-and-delete-steps/1-step-labels-filter.png)

## Open a Step

Click a step in the list. The step panel opens on the right and lists every test that uses the step. The **⋯** menu has **Labels**, **Refresh Tests**, and **Delete**. If the list of tests looks out of date, click **Refresh Tests**.

![The step panel with the tests that use the step and the ⋯ menu with Labels, Refresh Tests, and Delete](./images/edit-merge-and-delete-steps/2-step-panel.png)

## Edit a Step

1. Open the step.
2. Click **Edit**.
3. Change the step text.
4. Optional: change the context.
5. Click **Save**.
6. Confirm the change.

![The Edit step panel with the step text and its context](./images/edit-merge-and-delete-steps/3-edit-step.png)

Testomat.io changes the step in every test that uses it, so you don't have to edit the tests one by one.

## Add Labels to a Step

1. Open the step.
2. Click **Set labels**.
3. Select the labels.

To label several steps at once, select them and click **Labels** in the bar at the bottom.

## Merge Similar Steps

Two steps that mean the same thing, like `Open the Todos page.` and `Navigate to the Todos page.`, can become one. All tests then use the same step. Testomat.io updates the description of every test that uses these steps.

1. On the **Steps** page, click the multiselect icon to the left of the tabs.
2. Select the steps to merge.
3. Click **Merge** in the bar at the bottom.
4. In the **Merge Steps** window, type the step to keep in **Title**.
5. Click **Merge**.

![The bar at the bottom of the Steps page with 3 selected steps and the Merge button](./images/edit-merge-and-delete-steps/4-merge-steps.png)

## Delete One Step

Remove one specific step you no longer need. This is permanent.

1. Open the step.
2. Click the **⋯** button.
3. Select **Delete**.
4. Confirm.

## Delete All Unused Steps at Once

Remove all the clutter in one click: every manual step that no test uses. Steps that tests use stay. This is permanent. Testomat.io deletes the steps and reloads the page.

1. Go to the **Steps** page.
2. Click the **⋯** button next to **New**.
3. Select **Delete Unused Steps**.
4. Confirm.

## Next Steps

- [Reuse Steps in Tests](https://docs.testomat.io/project/steps-snippets/reuse-steps-in-tests)
- [Labels and Custom Fields](https://docs.testomat.io/advanced/tags-labels/labels-and-custom-fields)
