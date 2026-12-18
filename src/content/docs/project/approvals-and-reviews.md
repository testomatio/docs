---
title: Approvals and Reviews
description: Ask teammates to review tests, suites, runs, branches, and plans in Testomat.io, approve them or reject them, and find the items that wait for your review.
type: article
url: https://docs.testomat.io/project/approvals-and-reviews
head:
  - tag: meta
    attrs:
      name: keywords
      content: approvals, reviews, request review, approve, request changes, review requested, reviewers, tests, suites, runs, branches, plans, Testomat.io
---

Approvals work like a pull request review in GitHub. You ask your teammates to check a test, a suite, a run, a branch, or a plan. They approve it or request changes, and everyone sees the result next to the item.

A review status only informs your team. It does not block any action: you can still run, edit, or finish the item at any time.

:::note

Approvals and reviews are available on the Enterprise plan. See [Plan Features Comparison](https://docs.testomat.io/management/company/plan-features-comparison).

:::

## Turn On Approvals

1. Go to **Settings** → **Project**.
2. In **Tests Settings**, turn on **Enable approvals for tests, suites, branches, runs and plans**.

![The Enable approvals toggle in Tests Settings](./images/approvals-and-reviews/1-enable-approvals.png)

The review buttons now show on tests, suites, runs, branches, and plans in this project. If your plan does not include approvals, the toggle is not active and shows a hint.

When you turn the setting off, Testomat.io hides the reviews but keeps them. Turn the setting on again, and the reviews are back.

## Ask for a Review

1. Open the test, suite, run, branch, or plan.
2. Click **Ask for review** under the title.
3. On the **Request review** tab, under **Reviewers**, select who reviews the item:
   - **Anyone in the project**: any teammate who can review can approve it or request changes.
   - **Specific teammates**: select the people in the field. They show as chips.
4. Optional: type a **Comment**. It is added to the comments of the item.
5. Click **Request review**.

![The Request review tab with three specific teammates and a comment for four tests](./images/approvals-and-reviews/2-request-review.png)

The item shows **Review requested** under its title, and each teammate you selected gets a notification.

The dialog looks the same when you ask for a review of several items at once. See [Review Items in Bulk](https://docs.testomat.io/project/review-items-in-bulk).

## Approve or Request Changes

1. Open the item.
2. Click **Review requested** under the title to open the **Reviews** dialog.
3. Open the **Submit review** tab.
4. Optional: type your review in **Your review**.
5. Click **Approve** or **Request changes**.

![The Submit review tab of the Reviews dialog with the Advanced view link, the Comments button, and the Request changes and Approve buttons](./images/approvals-and-reviews/7-submit-review.png)

Done. The item gets its new status, and the person who asked for the review gets an email with your comment.

You can review an item even if nobody asked you. Any teammate who can review can approve it or request changes, except the author of the item.

To change your decision, open the **Reviews** dialog again and select the other button. To take your decision back, delete your review comment.

## Review a Test Side by Side

Read a test and write your review at the same time: the review opens as a panel next to the test in the editor.

1. Open the test and click **Review requested** under the title.
2. On the **Submit review** tab, click **Advanced view**.
3. Write your review in the panel next to the test.
4. Click **Approve** or **Request changes**.

![The test editor with the review panel next to the test description](./images/approvals-and-reviews/8-review-panel.png)

In the editor, the **Review requested** button above the title opens and closes the panel. The panel stays open when you switch between **Markdown**, **Rich editor**, and **Preview**, and it works in the Gherkin editor too. Your text stays when you switch tabs.

To quote a part of the test, select it in the Markdown or Gherkin editor and click **Add to review**. The text appears in your review, so the author sees exactly what you mean.

## Open the Comments of an Item

Click **Comments** at the bottom of the **Reviews** dialog. The comments of the item open on the right, with the cursor in the comment box.

![The Reviews dialog with the Comments button](./images/approvals-and-reviews/6-reviews-comments.png)

To ask a reviewer for another look, click **Re-request** next to their name in the **Reviews** dialog.

## Review Statuses

| Status | When the item gets it |
| --- | --- |
| **Requested** | Someone asked for a review, and no one has decided yet |
| **Approved** | At least one reviewer approved it, and no one requested changes |
| **Rejected** | At least one reviewer requested changes |
| **None** | Nobody asked for a review or reviewed the item |

One request for changes is enough to give the item the **Rejected** status, even if other reviewers approved it. The status stays until that reviewer changes the decision or the request is removed.

## Who Can Do What

| Situation | Manager | QA |
| --- | --- | --- |
| The item has no review request | All actions | All actions |
| The review is requested from you | All actions | Approve or request changes, change or take back your decision |
| The review is requested from **Anyone in the project** by another person | All actions | Approve or request changes, change or take back your decision |
| Another person requested the review from someone else | All actions | View only |

"All actions" means: ask for a review, approve, request changes, and add or remove reviewers.

- The person who asked for a review can always remove the request or ask again.
- Nobody can approve their own request.
- Read-only users can see the reviews but cannot change them.

Managers can change these rights for each role in the project roles.

## Find Items That Wait for a Review

The **Tests**, **Runs**, **Plans**, and **Branches** pages have a **Review requested** tab. Its counter shows how many items wait for a review. The tab is always there, even when the counter is 0.

![The Review requested tab with its counter on the Tests page](./images/approvals-and-reviews/3-review-requested-tab.png)

To find items by their review status:

1. Click the filter icon.
2. Open **Review** and select a status: **Requested**, **Approved**, **Rejected**, or **None**.
3. Click **Apply**.

![The review statuses in the Review filter](./images/approvals-and-reviews/4-review-filter.png)

You can also narrow the result to one person: **Requested from**, **Approved by**, or **Rejected by**.

On the **Tests** and **Runs** pages, you can search by review status with the query language too. See [Approval Variables](https://docs.testomat.io/advanced/tql/#approval-variables).

## Notifications and History

| Event | Who gets a notification |
| --- | --- |
| You ask a specific teammate for a review | The teammate: in the notifications panel, and by email 5 minutes later if the notification is still unread |
| A reviewer approves or requests changes | The person who asked for the review, by email. If nobody asked, the author of the item. |
| You ask **Anyone in the project** | Nobody. The item shows on the **Review requested** tab. |

The **History** tab of the item records every step, for example "Review requested from … by …", "Approved by …", "Changes requested by …", "Review withdrawn by …", and "Review request … dismissed by …".

![A review request in the History tab of a test](./images/approvals-and-reviews/5-review-history.png)

## Next Steps

- [Review Items in Bulk](https://docs.testomat.io/project/review-items-in-bulk)
- [Comments](https://docs.testomat.io/project/comments-notifications/comments)
- [Plans](https://docs.testomat.io/project/plans)
