---
title: Requirements
description: Keep your product requirements next to your tests in Testomat.io - see all requirements on one page, filter them, switch between the list and the suite view, and open a requirement's details.
type: article
url: https://docs.testomat.io/project/requirements
head:
  - tag: meta
    attrs:
      name: keywords
      content: Testomat.io, requirements, Requirements page, requirement details, Display by Suites, global requirements, linked requirements, orphaned requirements, traceability, Jira, Confluence, Linear
---

Requirements show what your product must do, and your tests show that it does. Keep them together in Testomat.io: add a requirement from Jira, Confluence, Linear, a file, or plain text, link it to suites, and see what is covered and what isn't.

Requirements are available on all plans and work without AI. With AI turned on, Testomat.io also writes a summary of each requirement and can build tests from it, see [AI for Requirements](https://docs.testomat.io/advanced/ai-powered-features/ai-requirements).

![Requirements in Testomat.io: add them, link them to suites, manage them, and use them with AI](./images/requirements-overview.png)

## The Requirements Page

Open **Requirements** in the left menu. Here you can:

1. Add a requirement with **New**.
2. Filter requirements by type: **Global**, **Linked**, or **Orphaned**, and by source: Jira, Confluence, Linear, File, or Text.
3. Search your requirements.
4. Switch the view with **Display by Suites**.
5. Ask AI about your requirements with **Chat with Requirements**.
6. Open a requirement to see its details. See [Requirement Details](https://docs.testomat.io/project/requirements/add-requirements#requirement-details).
7. Edit a requirement.
8. Delete a requirement.

![The Requirements page with the New and Chat with Requirements buttons, the filters, and the list of requirements](./images/requirements-page.png)

| Filter | Shows |
| --- | --- |
| **Global** | Requirements attached to every new test in the project. See [Make a Requirement Global](https://docs.testomat.io/project/requirements/add-requirements#make-a-requirement-global). |
| **Linked** | Requirements linked to at least one suite. |
| **Orphaned** | Requirements that aren't linked to any suite yet. |

The **Level** column shows where a requirement applies: **project** for a global requirement, **suite** for a linked one, and **none** for an orphaned one. The **Key** column shows the Jira issue key or the file name.

## Choose the View

The page opens as a list of requirements. To see every suite with its requirements instead, click **Display by Suites**. To go back, click **Display as List**.

- **The list** shows every requirement once. Use it to open a requirement and work with it.
- **Display by Suites** shows which suites have requirements and which don't.

When the key of a requirement is the same as its title, the list shows only the title.

## Next Steps

- [Add Requirements](https://docs.testomat.io/project/requirements/add-requirements)
- [Link and Manage Requirements](https://docs.testomat.io/project/requirements/link-and-manage-requirements)
- [AI for Requirements](https://docs.testomat.io/advanced/ai-powered-features/ai-requirements)
