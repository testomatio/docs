---
title: Link and Manage Requirements
description: Link requirements to suites in Testomat.io, turn a linked Jira or Linear issue into a requirement, add notes, and refresh a requirement after its source changes.
type: article
url: https://docs.testomat.io/project/requirements/link-and-manage-requirements
head:
  - tag: meta
    attrs:
      name: keywords
      content: Testomat.io, link requirement, attach requirement, detach requirement, Set requirements, convert issue to requirement, requirement notes, refresh requirement, traceability
---

Link a requirement to the suites that test it, so you always know what is covered. Then keep the requirement up to date as its source changes.

![Three ways to link a requirement to a suite, from the suite, from the requirement, or from a linked issue, and how to unlink it](./images/link-requirement-paths.png)

## Link a Requirement to a Suite

1. Open the suite.
2. Click **Set requirements** under the suite title. The **Attach requirements to suite** page opens.
3. Open the **All requirements** tab.
4. Click **Attach** next to the requirement.

The requirement moves to the **Attached to suite** tab. To unlink it, click **Detach** next to it.

### Link from the Requirement

You can also start from the requirement itself:

1. Open the **Requirements** page and open the requirement.
2. Click **Link Suite** at the top right, or **Link a suite** on the **Suites** tab.

The **Suites** tab lists every suite linked to the requirement. To unlink a suite, click **Detach** next to it. In the suite, its requirements appear under the suite title, next to **Set requirements**.

## Turn a Linked Issue into a Requirement

When a Jira or Linear issue is already linked to a suite, turn it into a requirement in one click. You don't need to add it again.

1. Open the suite.
2. Click **Set requirements**.
3. Open the **Linked issues** tab.
4. Click **Convert** next to the issue.

![The Linked issues tab in Attach requirements to suite with the Convert button](./images/convert-jira-issue-to-requirement.png)

Testomat.io creates the requirement and attaches it to the suite. You see it on the **Attached to suite** tab. If the issue is already a requirement, Testomat.io uses it, so you never get a duplicate.

You can also convert an issue on the **Issues** page: click **Convert** in the row of a Jira or Linear issue.

## Add Notes to a Requirement

A requirement from Jira, Confluence, Linear, or a file can't be edited in Testomat.io, because it comes from its source. Add notes instead, for example details that are missing or edge cases.

1. Open the **Requirements** page.
2. Open the requirement.
3. Click the **⋯** button at the top right.
4. Select **Edit Requirement Notes**.
5. Add your notes.
6. Click **Save**.

The notes appear on the **Summary** tab of the requirement, in **Requirement Notes**.

![Testomat.io - Requirement Notes on the Summary tab](./images/Edit_req_3.png)

A text requirement is yours, so you can change it: the menu item is **Edit Requirement**, and it opens **Edit Requirement Description**. You can also open the edit page from the list: click the **⋯** button next to the requirement and select **Edit**.

## Refresh a Requirement

Testomat.io refreshes every requirement from its source once a day. When you need a change right away, for example someone just updated the Jira issue, refresh the requirement yourself. You don't need to add it again.

1. Open the **Requirements** page.
2. Open the requirement.
3. Click the **⋯** button.
4. Select **Refresh Requirement**.

![The ⋯ menu of a requirement with Edit Requirement, Refresh Requirement, and Delete](./images/requirement-details-menu.png)

If you turned on AI after you added the requirement, a refresh also writes the AI summary.

## Next Steps

- [AI for Requirements](https://docs.testomat.io/advanced/ai-powered-features/ai-requirements)
- [Add Requirements](https://docs.testomat.io/project/requirements/add-requirements)
- [Requirements](https://docs.testomat.io/project/requirements)
