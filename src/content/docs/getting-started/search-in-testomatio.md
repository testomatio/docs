---
title: Search in Testomat.io
description: Find tests, suites, runs, plans, requirements, defects, and shared steps with text search, IDs, tags, filters, and TQL.
type: article
url: https://docs.testomat.io/getting-started/search-in-testomatio
head:
  - tag: meta
    attrs:
      name: keywords
      content: search tests, suite search, test filters, TQL, Testomat.io search, search by tag
---

Use search to find the right project item without leaving the page you are working on. Testomat.io supports text search, exact IDs, tags, filters, and TQL, so you can move from a broad search to a repeatable test selection.

## Choose a Search Mode

Our search function is designed to be both **flexible** and **precise**, helping you quickly locate test cases, runs, or reports. There are different search modes that you can you use for searching the data that you need:

1. Open the project area that contains the item you need, such as tests, suites, runs, plans, requirements, defects, or shared steps.
2. Use the search field on that page to type a word or phrase from the item title, file path, description, source key, or related metadata.

![Testomat.io - Search](./images/search_1.gif)

3. Use an exact public ID when you already know it. A test ID starts with `@T`; a suite ID starts with `@S`.

![Testomat.io - Search](./images/search_2.gif)

4. Use a tag when you want a tagged set of tests. A search that contains only a tag, such as `@smoke`, is treated as a tag filter.

![Testomat.io - Search](./images/search_3.png)

5. Add page filters when you need to narrow the same search by state, priority, assignee, labels, milestone, or other available filters.

![Testomat.io - Search](./images/search_4.gif)

6. Start the query with `=` when you need a structured TQL expression instead of free text.

![Testomat.io - Search](./images/search_5.gif)

That's it — the page now shows only the items that match your search and filters.

## Use Text Search

- **Broad Search** - type the words you want to find. By default, the search finds results containing any of the words you enter, even if they appear separately in different places. Use more specific words when the result is too broad.
- **Exact Match** – if you need strict search results, use quotation marks `" "` to force an exact match, for example `"login test"` or `"Regression Suite"`.

**For tests**, text search can match the title, tags in the title, file path, public title, and plain-text description.
**For suites**, it can match the title, public title, public ID, tags in the title, and file path.
**Other project areas** search the fields that fit the item, such as run title and environment, requirement summary, defect source key, or shared step title.

| Query | Result |
|-------|--------|
| `login test` | Finds results that contain the words `login` and `test` in indexed text, even when they are not next to each other. |
| `"login test"` | Finds results where the exact phrase `login test` appears. |
| `failed API request` | Can match results where the words appear in different parts of the item. |
| `"failed API request"` | Finds the exact phrase, which is useful when you debug a specific error message. |

## Read Test Results

When you search tests and suites, Testomat.io returns a suite tree with matching tests inside their suites. This keeps the result close to the way your project is organized.

| Search Type | Result Behavior |
|-------------|-----------------|
| Plain text | Searches indexed test and suite fields broadly, then keeps relevance order. |
| `@T...` | Returns the matching test when the ID exists. |
| `@S...` | Returns the matching suite when the ID exists. |
| `@tag` | Filters tests by the tag when no other query text is present. |
| `=...` | Runs a TQL query and returns the matching tests. |
| Filters without text | Returns matching tests from the database-backed filter path. |

:::note
Free-text test search keeps relevance order. Sort options apply to filter-only, state-only, and TQL searches, but they are ignored while a plain text query is active.
:::

## Use TQL Search

TQL is best when you want a repeatable selection for a plan, run, analytics view, or QA report. Start the query with `=`, then combine fields with operators.

```text
=tag == 'smoke'
=priority >= 'high'
=state IN ['manual', 'automated']
=suite % 'Checkout'
=status == 'failed'
=executed_by == 'qa@example.com' AND executed_at > days_ago(7)
```

| Need | Use |
|------|-----|
| One value | `field == 'value'` |
| Several values | `field IN ['one', 'two']` |
| Partial text in supported fields | `field % 'word'` |
| Date comparisons | `created_at > days_ago(7)` |
| Combined rules | `AND`, `OR`, `NOT` |

Use `==` for equality. A single `=` is not a valid comparison. Quote text values so Testomat.io treats them as text, not as field names.

For the full syntax, supported fields, and more examples, see [Query Language](https://docs.testomat.io/advanced/tql/) page.

## If This Doesn't Work

- Check that exact IDs include the `@T` or `@S` prefix. Without the prefix, Testomat.io treats the value as regular text.
- Check that text values in TQL are wrapped in quotes. If a word is not quoted, Testomat.io may read it as a field name.
- Simplify long TQL queries with `IN [...]` when several `OR` conditions make the query hard to read.

Still stuck? Contact support with the project name, the search text, and the result you expected. We are happy to help.

## Next Steps

- Create a test plan from a filtered test set.
- Run a manual regression from a saved plan.
- Use analytics filters to review the same test slice over time.