---
title: Custom Statuses
description: Add your own statuses on top of passed, failed, and skipped in Testomat.io - set them up in settings, pick them during a manual run, filter runs and tests by them, and chart them in analytics.
type: article
url: https://docs.testomat.io/project/runs/custom-statuses
head:
  - tag: meta
    attrs:
      name: keywords
      content: custom statuses, result status, known issue, blocked, needs review, RQL, TQL, has_custom_status, custom_status, analytics, Testomat.io
---

Passed, failed, and skipped don't always tell the whole story. A failed test can be a new bug or a known issue. A skipped test can be blocked or not ready. Custom statuses add that reason to the result.

Each custom status belongs to one result. You pick the result first, then the status that explains it.

![Diagram: Result → custom status → insight - PASSED → "Needs review" → filters and analytics](./images/custom-statuses/diagram.png)

## Set Up Custom Statuses

New projects come with a ready set of statuses. Change them to match how your team works.

1. Go to **Settings** in the sidebar.
2. Open **Custom statuses**.
3. Click the field for a result, for example **Custom statuses when test is passed**.
4. Enter one status per line.
5. Click **Update**.

![The Custom statuses page with the fields for passed, failed, and skipped tests](./images/custom-statuses/1-custom-statuses-settings.png)

The new statuses show up in every manual run.

Short, action-oriented names like **Blocked** or **Needs review** are the easiest to filter and read in a report. If you rename a status later, update the queries and charts that use it.

## Use a Custom Status in a Run

Pick a result for a test, and the statuses for that result appear under the result buttons. Click one to add it.

![Custom statuses under the PASSED button, with Management decision selected](./images/custom-statuses/2-selecting-custom-status.png)

The status adds detail. The [result](https://docs.testomat.io/project/runs/set-test-results) stays passed, failed, or skipped.

## Filter by Custom Status

**In one run.** Click the custom status filter in the status row at the top of the run. It lists every status used in the run, with the number of tests. Click a status to see its tests.

![The custom status filter with the statuses used in the run](./images/custom-statuses/3-custom-status-filter.png)

**Across runs.** On the **Runs** page, click the **Query Language Editor** button next to the search field, or start typing in the search field. Enter a query with `has_custom_status`, and click **Apply**.

```ini
has_custom_status == 'Known issue'
```

```ini
has_custom_status in ['Expected behavior','Minor issue','Management decision']
```

![A has_custom_status query in the Runs Query Editor](./images/custom-statuses/4-custom-status-search-tql-runs.png)

**Across tests.** On the **Tests** page, the same query uses `custom_status`.

```ini
custom_status in ['Expected behavior','Minor issue','Management decision']
```

![A custom_status query in the Tests Query Editor](./images/custom-statuses/5-custom-status-search-tql-tests.png)

Prefer plain words? With AI features turned on, type your request in the editor, and AI writes the query for you. See [Write a Query in Plain Words](https://docs.testomat.io/advanced/tql/#write-a-query-in-plain-words).

For every variable you can use, see [Runs variables](https://docs.testomat.io/advanced/tql/#runs-variables) and [Tests variables](https://docs.testomat.io/advanced/tql/#tests-variables).

## Chart Custom Statuses in Analytics

Custom charts show how statuses change over time, so recurring blockers stand out. Use these queries for runs:

```ini

has_custom_status in ['Blocked', 'Obsolete', 'Missing implementation', 'Unexecuted', 'Not ready', 'No time']
has_custom_status in ['Expected error', 'Known issue', 'Dependent defect']
has_custom_status in ['Expected behavior', 'Minor issue', 'Management decision']

```

And these for tests:

```ini

custom_status in ['Blocked', 'Obsolete', 'Missing implementation', 'Unexecuted', 'Not ready', 'No time']
custom_status in ['Expected error', 'Known issue', 'Dependent defect']
custom_status in ['Expected behavior', 'Minor issue', 'Management decision']

```

![A custom_status query for a new custom chart in Analytics](./images/custom-statuses/6-custom-status-search-tql-analytics.png)

The **Timeline** view in the sidebar shows the same statuses over time. See [Create a Custom Chart](https://docs.testomat.io/project/analytics/#create-a-custom-chart).

## Next Steps

- [Set Test Results](https://docs.testomat.io/project/runs/set-test-results)
- [Find and Pin Runs](https://docs.testomat.io/project/runs/find-and-pin-runs)
