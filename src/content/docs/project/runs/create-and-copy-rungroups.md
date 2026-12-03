---
title: Create and Copy RunGroups
description: Group runs by sprint, release, or build in Testomat.io - create a RunGroup with its merge strategy, or copy an existing one to start the next cycle.
type: article
url: https://docs.testomat.io/project/runs/create-and-copy-rungroups
head:
  - tag: meta
    attrs:
      name: keywords
      content: rungroup, create rungroup, copy rungroup, group runs, sprint, release, build, merge strategy, Testomat.io
---

A RunGroup collects runs that belong together, such as a sprint, a release, or a build. Instead of opening runs one by one, you see their combined result in one place.

## Create a RunGroup

1. Go to the **Runs** page.
2. Click **New**.
3. Select **New group**.
4. Optional: pick a **Group type**, such as **Build**, **Release**, or **Sprint**.
5. Enter the name.
6. Choose a **Merge strategy**. It decides how the group counts a test that ran more than once. See [Merge Strategies](https://docs.testomat.io/project/runs/merge-strategies).
7. Optional: add a description.
8. Click **Save**.

![New group in the New dropdown on the Runs page](./images/create-and-copy-rungroups/1-create-new-rungroup.png)

![The New RunGroup form with the group type, name, and merge strategy](./images/create-and-copy-rungroups/2-new-rungroup-form.png)

The group appears on the **Runs** page with a **New RunGroup** badge and opens right away, ready for its first run.

## Copy a RunGroup

To start the next sprint with the same set of runs, copy the group. You get a fresh group with the same tests, ready for new results.

1. Open the RunGroup.
2. Click the extra menu (`⋯`).
3. Select **Copy**.
4. In the **Choose copy settings** window, pick what comes with the copy (see the table below).
5. Click **Copy**.

![Copy in the extra menu of a RunGroup](./images/create-and-copy-rungroups/3-copy-rungroup-option.png)

![The Choose copy settings window](./images/create-and-copy-rungroups/4-copy-run-options.png)

| Option | What it copies |
| --- | --- |
| **Nested structure** | The groups inside the group |
| **Labels** | The labels of the runs |
| **Assignee** | Who runs each test |
| **Issues** | The linked issues |
| **Environments** | The environment settings |
| **Relaunch copied runs** | Starts the copied runs right away |

The new RunGroup appears on the **Runs** page, with **Copy** in its name.

![The copied RunGroup on the Runs page](./images/create-and-copy-rungroups/5-copied-rungroup-runs.png)

:::note

Only manual runs are copied. In a mixed run, automated tests come over as **Skipped**.

:::

## Next Steps

- [Add Runs to a RunGroup](https://docs.testomat.io/project/runs/add-runs-to-a-rungroup)
- [RunGroup Report](https://docs.testomat.io/project/runs/rungroup-report)
