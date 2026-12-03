---
title: Review Items in Bulk
description: Request a review, approve, or request changes for many Testomat.io tests, runs, or plans at once from the Review dialog.
type: article
url: https://docs.testomat.io/project/review-items-in-bulk
head:
  - tag: meta
    attrs:
      name: keywords
      content: review, approvals, bulk review, approve, request changes, request review, reviewers, tests, runs, plans, Testomat.io
---

You can review a whole batch of items at once. Select tests, runs, or plans, then ask your teammates for a review, approve all the items, or send them back with one comment.

:::note

**Review** is available when your subscription includes approvals and reviews. See [Plan Features Comparison](https://docs.testomat.io/management/company/plan-features-comparison).

:::

## Open the Review Dialog

| Items | What to do |
| --- | --- |
| **Tests** | On the **Tests** page, select the tests or suites. Click the extra menu (`⋯`) in the bottom panel and select **Review**. |
| **Runs** | On the **Runs** page, select the runs. Click the extra menu (`⋯`) in the bottom panel and select **Review**. |
| **Plans** | On the **Plans** page, select the plans. Click **Review** in the bottom panel. |

![The Review button in the bottom panel of the Plans page with two plans selected](./images/review-items-in-bulk/1-review-button.png)

The dialog title shows how many items you selected, for example **Review 2 plans**. The dialog has two tabs: **Request review** and **Submit review**.

## Request a Review

1. Open the **Request review** tab.
2. Under **Reviewers**, choose who reviews the items:
   - **Anyone in the project**: anyone with review access can approve or request changes.
   - **Specific teammates**: select the people in the field below. They show as chips.
3. Optional: type a **Comment**. Testomat.io adds it as a comment to every selected item.
4. Click **Request review**.

![The Request review tab with two specific teammates and a comment](./images/review-items-in-bulk/2-request-review.png)

Your teammates get the request, and the items wait for their review.

To cancel the requests for the selected items, click **Remove review requests**.

If you are the only person in the project, the dialog tells you so. Teammates who join the project later can review the items.

## Approve or Request Changes

1. Open the **Submit review** tab.
2. Type your review in **Your review**.
3. Click **Approve** or **Request changes**.

![The Submit review tab with a review comment and the Request changes and Approve buttons](./images/review-items-in-bulk/3-submit-review.png)

| Button | What it does |
| --- | --- |
| **Approve** | Approves every selected item that waits for your review. The comment is optional. |
| **Request changes** | Sends every selected item back with your comment. The button becomes active after you type a comment, so the author knows what to fix. |

Done. The items get their new status, and each person who requested a review gets one email with all of their items.

Testomat.io skips the items that do not wait for your review and updates the rest.

## Close the Dialog

Click **Cancel**. If you typed something, Testomat.io asks you before it closes the dialog:

- On the **Request review** tab, you can save the request or close the dialog without it.
- On the **Submit review** tab, click **Discard changes** to close the dialog. Your comment is not saved.

## Next Steps

- [Approvals and Reviews](https://docs.testomat.io/project/approvals-and-reviews)
- [Plans](https://docs.testomat.io/project/plans)
- [Bulk Actions for Runs](https://docs.testomat.io/project/runs/bulk-actions-for-runs)
- [Comments](https://docs.testomat.io/project/comments-notifications/comments)
