---
title: AI for Suites and Folders
description: Use AI on the Tests page of Testomat.io - chat with your tests, plan the project structure, summarize a suite, suggest missing tests, and check the health of a suite or folder.
type: article
url: https://docs.testomat.io/advanced/ai-powered-features/ai-for-suites
head:
  - tag: meta
    attrs:
      name: keywords
      content: Testomat.io, AI, Chat with Tests, Generate Project Structure, Summarize, suite description, Suggest Tests, Suggest More Tests, Remove Redundant Tests, Analyze Suite, suite stability, test coverage
---

Use AI to understand your tests and grow your test base. All these features start on the **Tests** page. Every result opens in the AI window, see [Work with the AI Window](https://docs.testomat.io/advanced/ai-powered-features/#work-with-the-ai-window).

## Chat with Tests in a Project

Ask AI about the tests in your project. AI searches, filters, and summarizes tests. It can also act on them: change priorities, add labels and tags, suggest new tests, and create test plans.

1. Go to the **Tests** page.
2. Click **Chat with Tests** at the top right.
3. Type your question, for example "Summarize this project by features".
4. Click **Send**.

![The Chat with Tests button at the top of the Tests page](./images/chat-with-tests-button.png)

## Chat with Tests in a Folder

Ask about the tests in one folder only.

1. Go to the **Tests** page.
2. Open the folder.
3. On the **Suites** tab, click **Chat with Tests**.

![The Chat with Tests button and the Analyze Suite option on the Suites tab of a folder](./images/chat-with-tests-folder.png)

To check the health of the whole folder, click the **⋯** button next to **Chat with Tests** and select **Analyze Suite**. See [Analyze a Suite or Folder](#analyze-a-suite-or-folder).

## Generate Project Structure

Plan a growing test project. AI looks at your folders, suites, and how tests are spread across them, asks about your priorities, and draws a mind map of the structure it recommends.

1. Go to the **Tests** page.
2. Click the **⋯** button next to **Chat with Tests**.
3. Select **Generate Structure**.
4. Answer the questions about your priorities.

![Testomat.io - AI-generated project structure mind map](./images/16-generate-structure.png)

Use the map to simplify deep folders, merge duplicate suites, or group tests by product feature. You can export it as **SVG** or **PNG**.

:::note

The mind map is a plan, not an automatic change. Nothing in your project moves until your team does it.

:::

You can draw diagrams like this yourself in any description. See [Mermaid Diagrams for Test Design](https://docs.testomat.io/advanced/mermaid-diagrams).

## Summarize a Suite

Let AI write the suite description for you. AI reads the tests in the suite and describes what they cover. The suite needs at least one test.

1. Go to the **Tests** page and open the suite.
2. On the **Tests** tab, click **Summarize**.
3. Review the text in the **Suite summary** window.
4. Click **Save as Description**.

![The Summarize button on the Tests tab of a suite](./images/summarize-suite-button.png)

The new text replaces the current description of the suite. To compare them first, click **Show Diff**.

## Suggest Tests for a Suite

Let AI find the tests your suite is missing. AI works from the tests you already have and the suite description. The suite needs at least one test or a description.

1. Go to the **Tests** page and open the suite.
2. Click the **⋯** button next to **Summarize**.
3. Select **Suggest Tests**.
4. Review the suggested tests on the **Context** side. They're highlighted in green, below your existing tests.
5. Click **Add** next to each test you want to keep. To skip a test, click **✕**.

![The Suggest tests window with the suggested tests and the Add buttons](./images/suggest-tests-result.png)

Nothing is added until you click **Add**, so pick only the tests you need. To get more ideas, click **Suggest More Tests**. To clear the list of suggestions, click **Clear Proposals**.

In BDD projects, Suggest Tests works the same way and suggests new scenarios for the feature.

![The Suggest tests window in a BDD project with suggested scenarios and the Add buttons](./images/suggest-tests-bdd.png)

### Suggest Tests from Requirements

When the suite is linked to requirements, for example a user story in Jira, AI also checks your existing tests against them. In the same **Suggest tests** window, click **Remove Redundant Tests** to remove the tests you no longer need.

To create suites and tests straight from a requirement, see [Analyze a Requirement](https://docs.testomat.io/advanced/ai-powered-features/ai-requirements/#analyze-a-requirement).

## Analyze a Suite or Folder

Check the health of one suite or folder without going through the whole project. The report shows:

- **Functional coverage** – which parts of your product the tests cover.
- **Stability** – flaky, unstable, or failing tests, based on recent runs.
- **Execution coverage** – how many tests ran in the last 14 days, and how many of them failed, were flaky, or passed.

The suite or folder needs between 1 and 1000 tests.

1. Go to the **Tests** page and open the suite.
2. Click the **⋯** button next to **Summarize**. In a folder, click the **⋯** button next to **Chat with Tests**.
3. Select **Analyze Suite**.

![The Analyze Suite window with the suite summary overview and the functional area coverage](./images/analyze-suite-result.png)

The report is saved in **Insights**, so you can close the window and come back to it later. See [AI Insights](https://docs.testomat.io/advanced/ai-powered-features/ai-insights).

## Next Steps

- [AI for Test Descriptions](https://docs.testomat.io/advanced/ai-powered-features/ai-for-tests)
- [AI for Requirements](https://docs.testomat.io/advanced/ai-powered-features/ai-requirements)
- [AI Insights](https://docs.testomat.io/advanced/ai-powered-features/ai-insights)
