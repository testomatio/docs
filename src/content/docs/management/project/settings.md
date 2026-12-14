---
title: Project Setup and Management
description: Discover how to manage project settings in Testomat.io, including configuring the project timezone for teams across different regions. This guide outlines step-by-step instructions to adjust settings for accurate time synchronization and project administration.
type: article
url: https://docs.testomat.io/management/project/settings
head:
  - tag: meta
    attrs:
      name: keywords
      content: Testomat.io, project settings, timezone configuration, project management, test management tools, team collaboration, software testing, administration
---

Manage your project in one place: set its timezone, change the testing framework, archive or delete it, and choose how long runs stay on the **Runs** page.

## Open Administration Mode

Most project settings are locked until you turn on **Administration** mode.

1. Click **Settings** in the sidebar.
2. Click **Project**.
3. Click **Administration** and confirm.

![The Project settings page with the Administration button](./images/settings-administration.png)

:::note

The **Administration** button is available to users with the **Owner** or **Manager** role. See [Manage Company Roles](https://docs.testomat.io/management/company/users-and-permissions/#how-to-manage-team-members-on-company-level).

:::

## Set the Project Timezone

Dates in the project are shown in UTC+00:00 by default. If your team works in another timezone, set it for the project.

1. Turn on [Administration mode](#open-administration-mode).
2. Select your timezone in the **Timezone** field.
3. Click **Update**.

![The Timezone list on the Project settings page](./images/settings-timezone.png)

To set your personal timezone, use your **Account** page.

## Change the Testing Framework

1. Turn on [Administration mode](#open-administration-mode).
2. Select a framework in **Project Framework**.
3. Select a programming language in **Project Language**.
4. Click **Update** and confirm.

![The Timezone, Project Framework, and Project Language fields](./images/settings-framework.png)

Testomat.io creates a new code template for the framework and sets it as default. Your existing templates stay.

## Archive or Delete a Project

1. Turn on [Administration mode](#open-administration-mode).
2. Click **Archive** or **Delete Project** at the bottom of the page.
3. Confirm your choice.

| Button | What happens |
| --- | --- |
| **Archive** | The project moves to the archive. You can restore it later. |
| **Delete Project** | The project and its data are deleted for good. This can't be undone. |

:::note

**Archive** is available on the **Professional** and **Enterprise** plans. See [Plan Features Comparison](https://docs.testomat.io/management/company/plan-features-comparison/).

:::

## Purge Old Runs

To keep the **Runs** page focused on current work, Testomat.io moves old runs to the archive after a period you set:

- By default, runs stay on the **Runs** page for **90 days**
- Only users with **Owner** or **Manager** roles can change the period: up to **365 days** on paid plans, and up to **60 days** on the Free plan
- Every day, finished runs older than the period are purged: they are compressed and moved to the archive, where you can restore them
- Runs that you archived yourself are not purged
- The archive has no time limit: runs stay there until you delete them
- Changing the period affects the next daily purge
- Deletion from archive is permanent and irreversible — deleted archived runs **cannot be restored**, even via the Pulse page

To change the period:

1. Click **Settings** in the sidebar.
2. Click **Project**.
3. Enter the number of days in the **Purge Old Runs** section.
4. Click **Save**.

![The Purge Old Runs section with 365 days](./images/settings-purge-old-runs.png)

You see the message **Settings updated successfully!**

## Next Steps

- [Purge Runs and RunGroups](https://docs.testomat.io/project/runs/purge-runs-and-rungroups/)
- [Archive and Unarchive Runs](https://docs.testomat.io/project/runs/archive-and-unarchive-runs/)
