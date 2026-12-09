---
title: Add Steps
description: Add reusable steps to the Testomat.io Steps Database - on the Steps page, with a context in the New Step panel, or from the steps you write in Classical and BDD tests.
type: article
url: https://docs.testomat.io/project/steps-snippets/steps
head:
  - tag: meta
    attrs:
      name: keywords
      content: steps database, add step, new step, reusable steps, step placeholders, step context, BDD steps, Testomat.io
---

The Steps Database keeps all reusable steps of your project. Every step in it shows up as a suggestion when you write a test, so you type it once and reuse it everywhere. 

![Four ways to add a step: on the Steps page, from the New menu, from a Classical test, and from a BDD scenario](./images/add-steps/add-steps-ways.png)

You can add a step in four ways:

| Where | How | Good for |
| --- | --- | --- |
| **Steps** page | Type a step in the **New Step** field and click **Create** | Adding one line quickly |
| **New** menu | Select **Step** and add a context | Telling your team where the step fits |
| Classical test | Write the steps under the `## Steps` heading and save the test | Filling the database while you write tests |
| BDD scenario | Save the scenario, and its steps are added on their own | BDD projects, with no extra work |

## Add a Step Quickly

1. Go to the **Steps** page.
2. Scroll to the end of the list.
3. Type the step in the **New Step** field.
4. Click **Create**.

![The New Step field and the Create button at the end of the steps list](./images/add-steps/1-quick-create-step.png)

## Add a Step with a Context

A context tells your team where the step fits. Testomat.io shows it next to the step in suggestions.

1. Go to the **Steps** page.
2. Click **New** at the top right.
3. Select **Step**.
4. Type the step in the **Step** field.
5. Optional: describe where to use the step in the field below.
6. Click **Save**.

![The New menu with Step and Snippet](./images/add-steps/2-new-step-snippet-options.png)

The **Step** field is required, so **Save** stays inactive until you type the step. The panel also has tips on writing good steps:

- Leave out **Given**, **When**, and **Then**, so the step fits any of them.
- Use `< >` for values that change, for example `I enter <name> into the system`.
- Reuse a step before you create a new one.

![The New Step panel with the Step field, the tips on writing good steps, and the context field](./images/add-steps/3-new-step-form.png)

## Add Steps from Your Tests

You don't have to fill the database by hand. Testomat.io adds steps from your tests when you save them:

| Project type | Testomat.io adds |
| --- | --- |
| Classical | Each list item under the `## Steps` heading, written with `*` or `1.` |
| BDD | Each step of a scenario or feature file |

To learn how to write steps in a test, see [Test Steps and Expected Results](https://docs.testomat.io/project/tests/test-steps-and-expected-results).

## Next Steps

- [Reuse Steps in Tests](https://docs.testomat.io/project/steps-snippets/reuse-steps-in-tests)
- [Edit, Merge, and Delete Steps](https://docs.testomat.io/project/steps-snippets/edit-merge-and-delete-steps)
- [Snippets](https://docs.testomat.io/project/steps-snippets/snippets)
