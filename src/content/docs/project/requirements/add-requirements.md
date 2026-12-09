---
title: Add Requirements
description: Add requirements to a Testomat.io project from Jira, Confluence, Linear, a file, or plain text, and make a requirement global so every new test gets it.
type: article
url: https://docs.testomat.io/project/requirements/add-requirements
head:
  - tag: meta
    attrs:
      name: keywords
      content: Testomat.io, add requirement, Jira requirement, Confluence requirement, Linear requirement, text requirement, import file requirement, PDF, DOCX, XLSX, global requirement, Make Global
---

Bring your requirements into Testomat.io from where your team already keeps them. You can add them to a new project before you write any tests, or to an ongoing project at any time.

## Add a Requirement

1. Open the **Requirements** page.
2. Click **New** at the top right.
3. Select the source, for example **New Jira requirement**.
4. Fill in the fields for this source. See the table below.
5. Click **Save**.

![The New menu on the Requirements page with the five requirement sources](./images/new-requirement-menu.png)

| Source | Menu item | What to enter | Before you start |
| --- | --- | --- | --- |
| Jira | **New Jira requirement** | The Jira issue ID or URL | [Connect Jira](https://docs.testomat.io/integrations/issues-management/jira/#how-to-connect-to-jira-project) |
| Confluence | **New Confluence requirement** | The Confluence page URL | [Connect Confluence](https://docs.testomat.io/integrations/issues-management/confluence) |
| Linear | **New Linear requirement** | The issue key, such as `ENG-123`, or its URL | [Connect Linear](https://docs.testomat.io/integrations/issues-management/linear) |
| Text | **New text requirement** | A title and a description of at least 500 characters | — |
| File | **Import file requirement** | A title and the file | — |

Jira, Confluence, and Linear need the matching integration. If it isn't connected yet, the form tells you so and links to the setup steps.

![The New Requirement form for Confluence with the message to connect it in Issues Management](./images/connect-confluence-message.png)

The requirement appears in the list, and you can link it to suites. See [Link and Manage Requirements](https://docs.testomat.io/project/requirements/link-and-manage-requirements).

### Jira, Confluence, and Linear

Testomat.io imports the title and the description, and keeps them up to date: every requirement is refreshed from its source once a day. To get the latest version right away, see [Refresh a Requirement](https://docs.testomat.io/project/requirements/link-and-manage-requirements#refresh-a-requirement).

What else comes with the requirement depends on the source:

| Source | Also imported |
| --- | --- |
| Jira | The files attached to the issue. For an epic, the descriptions of its subtasks too. |
| Confluence | Tests and suites already linked to the page are linked to the requirement. |
| Linear | Tests and suites already linked to the issue are linked to the requirement. |

### Files and Text

Use the documents your team already has: PRDs, specs, briefs, or spreadsheets. A file can be PDF, DOCX, XLSX, and other formats.

![The New Requirement form for a file with the Title field and Browse a file](./images/new-file-requirement.png)

For a text requirement, paste the text into **Description**, or click **Dictate** and say it, see [Voice Mode](https://docs.testomat.io/advanced/ai-powered-features/voice-mode). You can add images and other files after you save it, on the **Attachments** tab of the requirement.

![The New Requirement form for text with the Title and Description fields and the Dictate button](./images/new-text-requirement.png)

## Requirement Details

After you save a requirement, click it in the list to open it. The details have four tabs: **Summary**, **Suites** with the linked suites, **Source** with the original text, and **Attachments**. At the top, the **⋯** button has the actions for this requirement, such as editing, refreshing, and deleting it.

![A requirement with the Summary, Suites, Source, and Attachments tabs and its ⋯ menu](./images/requirement-details-menu.png)

If AI is turned off, the details show the full text of the requirement instead of the summary.

## Make a Requirement Global

A global requirement is attached to every new test in the project. This helps with compliance rules, standards, or documents that apply to all tests.

1. Open the **Requirements** page.
2. Open the requirement.
3. Click the **⋯** button at the top right.
4. Select **Make global**.

![Testomat.io - Make a requirement global](./images/Global_req_1.png)

:::note

Only a requirement that isn't linked to any suite can be global. For a linked requirement, **Make global** is greyed out. To undo, click **Unmake global** on the requirement.

![Testomat.io - Requirements as Global](./images/Global_req_2.png)

:::

## Next Steps

- [Link and Manage Requirements](https://docs.testomat.io/project/requirements/link-and-manage-requirements)
- [AI for Requirements](https://docs.testomat.io/advanced/ai-powered-features/ai-requirements)
- [Requirements](https://docs.testomat.io/project/requirements)
