---
title: AI for Requirements
description: Use AI on requirements in Testomat.io - get a summary, find edge cases, generate suites and tests from a requirement, check test coverage, and chat with your requirements.
type: article
url: https://docs.testomat.io/advanced/ai-powered-features/ai-requirements
head:
  - tag: meta
    attrs:
      name: keywords
      content: Testomat.io, AI for Requirements, requirement summary, Analyze Requirement, edge cases, Suggest Suites, generate tests from requirements, Clarify Requirement, Analyze Tests Coverage, Find Tests For Requirement, Chat with Requirements, image understanding
---

Turn your requirements into tests faster. With AI turned on, Testomat.io reads each requirement, writes a short summary, and helps you find edge cases, create suites and tests, and check what your tests cover.

To add requirements and link them to suites, see [Requirements](https://docs.testomat.io/project/requirements). To turn on AI, see the [AI section in Administration](https://docs.testomat.io/management/company/administration/#ai). AI features for requirements are available on paid plans, see [Plan Features Comparison](https://docs.testomat.io/management/company/plan-features-comparison).

![AI for requirements: the summary, Analyze Requirement, more checks in the ⋯ menu, and Chat with Requirements](./images/ai-requirements-overview.png)

## Requirement Summary

When you add a requirement, AI reads its source and writes a structured summary. The summary is used in every AI action on the requirement.

If a requirement was added before you turned on AI, it shows "Summary is not available". The summary is written during the daily refresh. To get it right away, refresh the requirement, see [Refresh a Requirement](https://docs.testomat.io/project/requirements/link-and-manage-requirements#refresh-a-requirement).

### Images in Requirements

Attach images to a requirement, and AI adds what it sees in them to the summary. This also works for images attached to a Jira issue, because they're imported with the requirement. The tests AI writes then take the visual details into account.

What AI found in the images appears on the **Summary** tab, in **Attached Image**. The attachments are also added to the suites and tests created from the requirement.

![Testomat.io - Attached Image section](./images/Image_req_2.png)

## Analyze a Requirement

Start every analysis the same way:

1. Open the **Requirements** page.
2. Open the requirement.
3. On the **Summary** tab, click **Analyze Requirement**.

![Testomat.io - Analyze Requirement button](./images/AI_edge_case_1.png)

Then choose what you need in the AI window.

### Find Edge Cases

Click **Analyze For Edge Cases**. AI lists the edge cases and how to handle them. To get more, click **Think of more edge cases**. To keep an edge case, click **Copy** and add it to the requirement notes.

### Create Suites

Click **Suggest Suites**, then click **Add** next to each suite you want. The new suites are linked to the requirement. To fill a new suite with tests, click **Suggest Tests to {Suite_name}**.

### Create Tests

When a suite is already linked to the requirement, click **Add tests to {Suite_name} Suite**. Then:

1. Review the suggested tests. To change a title, double-click it.
2. Click **Add** next to each test you want. To get more ideas, click **Suggest More Tests**.
3. To write the steps for an added test, click **Write Description**, then **Update Test Description**.

Nothing is added until you click **Add**.

You can also suggest tests from the suite itself, see [Suggest Tests from Requirements](https://docs.testomat.io/advanced/ai-powered-features/ai-for-suites/#suggest-tests-from-requirements).

## Check a Requirement

Open the requirement and, on the **Summary** tab, click the **⋯** button next to **Analyze Requirement**. **Analyze Tests Coverage** needs a suite linked to the requirement, otherwise it's greyed out.

| Option | What AI does |
| --- | --- |
| **Clarify Requirement** | Finds unclear places and edge cases, and suggests how the logic could work. |
| **Analyze Tests Coverage** | Checks whether your tests cover the requirement. Click **Add Missing Tests to {suite_name}** to fill the gaps, or **Remove Redundant Tests** to remove tests that don't belong. |
| **Find Tests For Requirement** | Finds tests that are linked to the requirement and tests that probably should be. |

![The menu next to Analyze Requirement with Clarify Requirement, Analyze Tests Coverage, and Find Tests For Requirement](./images/analyze-requirement-menu.png)

## Chat with Requirements

Ask AI about your requirements. AI searches, filters, summarizes, and analyzes them. The project needs at least one requirement.

1. Open the **Requirements** page.
2. Click **Chat with Requirements** at the top right.
3. Type your question and click **Send**.

![The AI Assistant window for requirements with the message field and the Send button](./images/chat-with-requirements.png)

## Next Steps

- [Requirements](https://docs.testomat.io/project/requirements)
- [AI for Suites and Folders](https://docs.testomat.io/advanced/ai-powered-features/ai-for-suites)
- [AI Insights](https://docs.testomat.io/advanced/ai-powered-features/ai-insights)
