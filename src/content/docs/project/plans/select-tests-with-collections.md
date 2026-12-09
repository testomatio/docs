---
title: Select Tests with Collections
description: Choose the tests of a Testomat.io plan from a list or with filters, exclude tests, check the matched tests, and combine several collections in one plan.
type: article
url: https://docs.testomat.io/project/plans/select-tests-with-collections
head:
  - tag: meta
    attrs:
      name: keywords
      content: test plan collections, plan filters, include tests by filters, exclude tests by filters, matched tests, Select from list, Chosen mode, Filtered mode, Testomat.io
---

A collection is a set of tests inside a plan. Every plan starts with **Collection 1**. You can pick its tests by hand or describe them with filters. With filters, new tests that match join the plan on their own.

![How collections work: filters inside a collection must all match, a test joins the plan if it matches any collection, and excluded tests stay out](./images/select-tests-with-collections/collections-logic.png)

## Pick Tests from a List

1. In the plan panel, keep **Tests** selected in the collection.
2. Click **Select from list**.
3. Select the tests.

The collection shows how many tests you picked, for example **Selected: 24 tests**, and the **Chosen mode** label.

## Include Tests by Filters

1. In the collection, open the **Tests** list.
2. Select a filter type.
3. Select the values.

![The list of filter types in a collection: Tests, Suites & folders, Milestones, Tags, Priority, Assignees, Labels, Custom field, and Query](./images/select-tests-with-collections/1-include-filter-types.png)

You can include tests by **Suites & folders**, **Milestones**, **Tags**, **Priority**, **Assignees**, **Labels**, **Custom field**, or **Query**. **Milestones**, **Labels**, and **Custom field** depend on your subscription plan. To write a query, see [Testomat.io Query Language](https://docs.testomat.io/advanced/tql).

To add one more filter, click **Add filter**. A test must match every filter of the collection. The collection then shows the **Filtered mode** label.

:::note

**Tests** is a mode, not a filter. A collection in **Chosen mode** can't have filters, so add a new collection for them.

:::

## Exclude Tests

1. Under **Exclude tests by filters**, click **Add filter**.
2. Select **Tests**, **Suites & folders**, or **Query**.
3. Select the values.

Excluded tests stay out of the plan, even when a collection includes them.

## Check the Matched Tests

Open the **Matched tests** tab. It shows every test the plan holds right now.

![The Matched tests tab with the search field, the view icons, and the list of tests](./images/select-tests-with-collections/2-matched-tests-tab.png)

To find a test, type in **Search matched tests**. To switch between the tree and the list, click the icons on the right.

## Combine Several Collections

1. Click **Add collection**.
2. Set the filters of the new collection.
3. Click **Save**.

A test joins the plan when it matches at least one collection.

| Action | Result |
| --- | --- |
| Turn off the collection toggle | The tests of this collection leave the plan. The collection itself stays, so you can turn it on again |
| **All tests** | The collection gets every test, and its filters are removed. Testomat.io asks you to confirm |
| Delete a filter (✕) | The filter is removed. Testomat.io asks you to confirm |
| Delete a collection | The collection and its filters are removed. Testomat.io asks you to confirm. The first collection can't be deleted |

## Next Steps

- [Launch a Run from a Plan](https://docs.testomat.io/project/plans/launch-a-run-from-a-plan)
- [Testomat.io Query Language](https://docs.testomat.io/advanced/tql)
