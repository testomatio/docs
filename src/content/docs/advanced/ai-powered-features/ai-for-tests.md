---
title: AI for Test Descriptions
description: Use AI on a single test in Testomat.io - write or improve the description, turn code or screenshots into steps, suggest test data, find duplicates, and review test quality.
type: article
url: https://docs.testomat.io/advanced/ai-powered-features/ai-for-tests
head:
  - tag: meta
    attrs:
      name: keywords
      content: Testomat.io, AI, Suggest Description, Improve Description, Suggest Better Description, BDD scenario, Generate from Screenshot, Write Description from Code, Suggest Test Data Examples, Find Duplicates, Test Quality Review, Code Quality Review, BDD Scenario Quality Review
---

Use AI to write and check one test at a time. All these features are on the **Description** or **Code** tab of a test. Every result opens in the AI window, see [Work with the AI Window](https://docs.testomat.io/advanced/ai-powered-features/#work-with-the-ai-window).

![AI options for a test, grouped by what the test has: only a title, a description, code, or image attachments](./images/ai-test-options.png)

The main AI button of a test depends on what the test already has: **Suggest Description** for a test with only a title, **Improve Description** for a test with a description. The other options are in the **⋯** menu next to it. Options that don't fit the test are greyed out, for example **Write Description from Code** for a manual test.

![The Suggest Description button and its menu with Find Duplicates on the Description tab of a test](./images/suggest-description-menu.png)

## Suggest a Test Description

Let AI write a description for a test that has only a title. AI looks at the title and at descriptions of similar tests, and follows your project's test template.

1. Go to the **Tests** page and open the test.
2. On the **Description** tab, click **Suggest Description**.
3. Review the steps and expected results on the **Suggested Action** tab.
4. Click **Update Test Description**.

![The Suggest description window with the suggested steps and the Update Test Description button](./images/suggest-description-result.png)

When you click **Edit**, each step and expected result gets its own field, so you can fix one line without retyping the rest.

![The Suggest description window in edit mode with separate fields for a step and its expected result](./images/suggest-description-edit.png)

## Suggest a BDD Scenario

In BDD projects, AI writes the scenario for you in Given/When/Then format. The button is available while the test has no scenario steps yet.

1. Open a test in your BDD project.
2. On the **Scenario description** tab, click **Suggest Description**.
3. Review the scenario in the **Suggest description** window.
4. Click **Save Scenario**.

## Suggest a Better Description

Turn a rough draft into a clear test. AI rewrites the description with a clear structure, objectives, and context.

1. Go to the **Tests** page and open the test.
2. On the **Description** tab, click the **⋯** button next to **Improve Description**.
3. Select **Suggest Better Description**.
4. Click **Show Diff** to compare your text with the AI version.
5. Click **Update Test Description**.

![The Suggest better description window with the rewritten steps and the Update Test Description and Show Diff buttons](./images/suggest-better-description-result.png)

## Generate a Description from a Screenshot

Turn the screenshots attached to a test into steps, expected results, and test data. This works in Classical projects, and the test needs at least one image attachment.

1. Open the test and attach the screenshots.
2. On the **Description** tab, click the **⋯** button next to **Improve Description** or **Suggest Description**.
3. Select **Generate from Screenshot**.
4. Review the result on the **Suggested Action** tab. To compare it with what the test has now, open **Current test**.
5. Click **Update Test Description**.

![The Generate description from screenshot window with the analyzed screenshots and the suggested description](./images/generate-from-screenshot-result.png)

The new steps are added below your existing description, so nothing you wrote is lost. AI reads up to three new images at a time, each up to 10 MB. Screenshots that are already in the description are skipped.

The same option works for suites: click **Update Suite Description** at the end.

## Write a Description from Code

Let AI turn test code into a description everyone on the team can read. The test needs code.

1. Go to the **Tests** page and open an automated test.
2. On the **Code** tab, click **Write Description from Code**.

![The Write Description from Code button and the Code Quality Review option on the Code tab of a test](./images/write-description-from-code.png)

## Suggest Test Data

Let AI come up with realistic input values for a test, including edge cases. The test needs a description.

1. Go to the **Tests** page and open the test.
2. On the **Description** tab, click the **⋯** button next to **Improve Description**.
3. Select **Suggest Test Data Examples**.

![Testomat.io - AI-powered](./images/613-suggest-params-1-2.png)

Use the data as it is, or change it before you run the test.

## Find Duplicate Tests

Keep your project clean without searching for repeats by hand. AI compares the test with the rest of the project and finds tests with the same description.

1. Go to the **Tests** page and open the test.
2. On the **Description** tab, click the **⋯** button next to **Suggest Description** or **Improve Description**.
3. Select **Find Duplicates**.
4. Click **Remove** to delete the duplicates you don't need.

:::note

If you remove a test by mistake, open the **Pulse** page and the **Deleted** tab to see what was deleted and restore the test. See [Pulse](https://docs.testomat.io/project/pulse).

![The Pulse page with the Created, Changed, and Deleted tabs](./images/pulse-page.png)

:::

## Review Test Quality

Get a quick, consistent review of a test before a teammate looks at it. AI gives a score and tells you what to improve. It checks:

- **Title clarity** – the title says what is tested, even to someone new to the project.
- **Preconditions** – they're listed, especially for complex tests.
- **Steps** – another tester can repeat them without asking you.
- **Expected results** – it's clear what success looks like.
- **Reusability** – a new team member understands the test without extra help.

### Review a Manual Test

The test needs a description.

1. Go to the **Tests** page and open the test.
2. On the **Description** tab, click the **⋯** button next to **Improve Description**.
3. Select **Test Quality Review**.

AI shows a **Test Case Score** and its recommendations in the **Test Case Quality Review** window.

In BDD projects, the same review is called **BDD Scenario Quality Review**. When the scenario already has steps, it's the main button on the **Scenario description** tab.

![The BDD Scenario Quality Review button on the Scenario description tab of a BDD test](./images/bdd-scenario-quality-review.png)

### Review Test Code

1. Go to the **Tests** page and open an automated test.
2. On the **Code** tab, click the **⋯** button next to **Write Description from Code**.
3. Select **Code Quality Review**.

AI gives the code a **Test Code Score** out of 10 and advice on what to improve. The review is saved in **Insights**, so you can come back to it later.

![The Test Code Quality Review window with the score, the recommendation, and the message about the saved Insight](./images/code-quality-review-result.png)

## Next Steps

- [AI for Suites and Folders](https://docs.testomat.io/advanced/ai-powered-features/ai-for-suites)
- [AI for Runs and Plans](https://docs.testomat.io/advanced/ai-powered-features/ai-for-runs)
- [AI Insights](https://docs.testomat.io/advanced/ai-powered-features/ai-insights)
