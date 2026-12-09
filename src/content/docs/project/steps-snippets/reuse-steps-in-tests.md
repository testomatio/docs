---
title: Reuse Steps in Tests
description: Insert steps from the Testomat.io Steps Database into Classical and BDD tests with suggestions and the Add steps buttons, and refresh the steps when a new step doesn't show up.
type: article
url: https://docs.testomat.io/project/steps-snippets/reuse-steps-in-tests
head:
  - tag: meta
    attrs:
      name: keywords
      content: reuse steps, step suggestions, autocomplete steps, Add steps, Trigger suggestions, Refresh Steps, BDD autocomplete, Testomat.io
---

Reusing steps saves you typing and keeps your tests consistent: you write a step once, and when you change it, every test that uses it updates on its own. To reuse a step, pick it from the suggestions while you write a test.

![How reuse works: write a step once, pick it in tests, edit it once, and all tests update](./images/reuse-steps-in-tests/reuse-steps-flow.png)

## Insert a Step in the Markdown Editor

1. Open the test and go to the **Markdown** tab.
2. Under the `## Steps` heading, type `*` or `1.`.
3. Start typing the step.
4. Select it in the list, or press **Tab** to take the first one.

![The list of matching steps under the Steps heading in the Markdown editor](./images/reuse-steps-in-tests/1-markdown-step-autocomplete.png)

To see all steps at once, click **Add steps(unordered)** or **Add steps(ordered)** in the toolbar.

## Insert a Step in the Rich Editor

1. Open the test and go to the **Rich editor** tab.
2. Start typing in a **Step** field.
3. Select the step in the list.

![A step field in the Rich editor with the list of matching steps and the number of uses](./images/reuse-steps-in-tests/2-classic-editor-step.png)

The list shows how many tests use each step, so you can pick the one your team uses most.

## Insert a Step in a BDD Scenario

1. Open the scenario in the editor.
2. Type the keyword, for example **When**, and start typing the step.
3. Select the step in the list, or press **Tab**.

![The list of matching steps in the Gherkin editor of a BDD project](./images/reuse-steps-in-tests/3-bdd-editor-step.png)

## Refresh the Steps

If a step you just added isn't in the list yet, refresh the database:

1. Go to the **Steps** page.
2. Click the **⋯** button next to **New**.
3. Select **Refresh Steps**.

![The ⋯ menu of the Steps page with Refresh Steps and Delete Unused Steps](./images/reuse-steps-in-tests/4-refresh-steps.png)

To turn step suggestions on or off, use **Autocomplete Steps** in the editor options. See [Classical Test Case Editor](https://docs.testomat.io/project/tests/classical-test-case-editor#editor-options).

## Next Steps

- [Add Steps](https://docs.testomat.io/project/steps-snippets/steps)
- [Snippets](https://docs.testomat.io/project/steps-snippets/snippets)
- [Test Steps and Expected Results](https://docs.testomat.io/project/tests/test-steps-and-expected-results)
