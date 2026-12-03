---
title: Merge Strategies
description: Decide how a Testomat.io RunGroup counts a test that ran more than once - Realistic, Optimistic, or Pessimistic - with examples, and merge several runs into one.
type: article
url: https://docs.testomat.io/project/runs/merge-strategies
head:
  - tag: meta
    attrs:
      name: keywords
      content: merge strategy, realistic, optimistic, pessimistic, merge runs, rungroup results, Testomat.io
---

The same test can run several times in a group: a retry, another environment, a rerun. It can pass once and fail once. The merge strategy decides which result the group shows.

## The Three Strategies

| Strategy | The test counts as | Good for |
| --- | --- | --- |
| **Realistic** | Its result in the last run, skipped results aside | Seeing where things stand right now |
| **Optimistic** | Passed, if it passed in at least one run | Retries and flaky tests |
| **Pessimistic** | Failed, if it failed in at least one run | Release checks where any failure matters |

![Diagram: Same runs, three answers - Run 1: A failed, B failed; Run 2: A passed, B passed → Realistic: 2 passed; Optimistic: 2 passed; Pessimistic: 2 failed](./images/merge-strategies/diagram.png)

For example, two runs in a group have the same tests A and B. In run 1, both failed. In run 2, both passed.

- **Realistic** shows 2 passed, because run 2 is the latest.
- **Optimistic** shows 2 passed.
- **Pessimistic** shows 2 failed.

## Examples

The group result shows on the RunGroup page, next to **Tests**. These two examples show how the same runs give different results under each strategy.

### Same Tests in Different Environments

A group has two runs with the same 12 tests, one on Chrome and one on Safari. In the first run, 3 tests failed. In the second run, 2 other tests failed.

| Strategy | Group result | Why |
| --- | --- | --- |
| **Realistic** | 10 passed, 2 failed | The last run counts. |
| **Optimistic** | 12 passed | Each test passed in at least one run. |
| **Pessimistic** | 7 passed, 5 failed | Every test that failed anywhere counts as failed. |

### Runs with Different Tests

Now add two more runs to the same group, with 5 new tests. Each new test failed in one of these runs and passed in the other. The group has 17 unique tests.

| Strategy | Group result | Why |
| --- | --- | --- |
| **Realistic** | 12 passed, 5 failed | The latest result of each unique test counts. |
| **Optimistic** | 17 passed | Each test passed in at least one run. |
| **Pessimistic** | 7 passed, 10 failed | Every test that failed anywhere counts as failed. |

## Choose or Change the Strategy

You pick the strategy when you [create a RunGroup](https://docs.testomat.io/project/runs/create-and-copy-rungroups). To change it:

1. Open the RunGroup's extra menu (`⋯`).
2. Select **Edit**.
3. Pick another **Merge strategy**.
4. Click **Save**.

![The Merge strategy options in the Edit RunGroup panel](./images/merge-strategies/2-select-strategy.png)

The group's results are recounted right away.

## Merge Runs

Merging combines several runs into one run with all their unique tests.

1. On the **Runs** page, click the **Multi-select** icon.
2. Select the runs.
3. Click the extra menu (`⋯`) in the bottom panel.
4. Select **Merge**.
5. In the **Merge reports** window, pick the environment, name the merged run, and choose a **Merge strategy**.
6. Turn on **Keep original runs** if you need them after the merge.
7. Click **Merge**.

![Merge in the extra menu of the bulk actions panel](./images/merge-strategies/3-merge-runs-option.png)

![The Merge reports window](./images/merge-strategies/4-merge-reports-pop-up.png)

The merged run appears on the **Runs** page.

## Next Steps

- [RunGroup Report](https://docs.testomat.io/project/runs/rungroup-report)
- [Create and Copy RunGroups](https://docs.testomat.io/project/runs/create-and-copy-rungroups)
