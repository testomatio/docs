---
title: Find and Pin Runs
description: Get to the runs you need on the Testomat.io Runs page - use filters, show the runs assigned to you, search with the query language, share a filter as a link, and pin important runs and RunGroups to the top.
type: article
url: https://docs.testomat.io/project/runs/find-and-pin-runs
head:
  - tag: meta
    attrs:
      name: keywords
      content: filter runs, runs filters, assigned to me, TQL, runs query language, share filter, pin run, pin rungroup, Testomat.io
---

When the **Runs** page holds hundreds of runs, filters take you to the right ones in seconds, and pinned runs always stay at the top.

## Filter Runs

1. Click the filter icon on the **Runs** page.
2. Pick the values you need: **Status**, **Assigned to run**, **Created by**, **Environment**, **Milestone**, or **Field**.
3. Click **Apply**.

![The Filters panel on the Runs page](./images/find-and-pin-runs/1-run-filters.png)

The tabs under the filters, such as **Manual**, **Automated**, **Mixed**, **Unfinished**, and **Groups**, work as quick filters.

To see only your runs, open the **Assigned to run** filter and pick **Me**. It's always first in the list. The filter stays on when you leave the page and come back.

## Search with the Query Language

For more exact searches, use the query editor:

1. Click the query editor icon next to the search field.
2. Enter a query, for example with `finished_at`, `passed_count`, or `has_test_label`. You can also pick one of the **Examples**.
3. Click **Apply**.

![A query in the Runs query editor](./images/find-and-pin-runs/2-filter-run-tql.png)

With AI features turned on, you can also describe what you need in plain words, and AI writes the query. To reuse a query later, click **Save query**. See [Runs variables](https://docs.testomat.io/advanced/tql/#runs-variables) for the full list.

## Share a Filter

Set the filters on the **Runs** or **Runs Archive** page, then copy the page URL. Anyone who opens the link sees the same filtered list.

## Pin Runs and RunGroups

Pin the runs you check every day: the current regression, a release group, a hotfix.

1. Open the extra menu (`⋯`) of the run or RunGroup.
2. Select **Pin**.

![Pin in the extra menu of a run](./images/find-and-pin-runs/3-pin-run.png)

The run moves to the top of the list, and a pin icon shows next to its title.

![A pinned run at the top of the list](./images/find-and-pin-runs/4-pinned-run.png)

## Next Steps

- [Bulk Actions for Runs](https://docs.testomat.io/project/runs/bulk-actions-for-runs)
- [Archive and Unarchive Runs](https://docs.testomat.io/project/runs/archive-and-unarchive-runs)
