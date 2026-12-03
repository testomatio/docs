---
title: Share a Run Report
description: Share a Testomat.io run report with people outside the project - send it by email, or create a public link with an expiration date and a passcode, and stop sharing any time.
type: article
url: https://docs.testomat.io/project/runs/share-a-run-report
head:
  - tag: meta
    attrs:
      name: keywords
      content: share run report, public report, share by email, passcode, expiration date, stop sharing, Testomat.io
---

Send results to people who don't use Testomat.io, such as a product owner, a client, or a partner. Share the report by email or with a public link.

![Diagram: Email vs public link - by email → public report without a passcode; public link → expiration date + passcode](./images/share-a-run-report/diagram.png)

| Option | What the reader gets |
| --- | --- |
| **Share report by Email** | An email with the report. It also creates a public report without a passcode. |
| **Share** (public link) | A link that expires, protected by a passcode by default |

## Share by Email

1. Open the run and click **Report**.
2. Click the extra menu (`⋯`) at the top right.
3. Select **Share report by Email**.
4. Enter one or more emails, separated by commas.
5. Click **Send**.

![Share report by Email in the extra menu of the report](./images/share-a-run-report/1-share-by-email.png)

The report is on its way.

## Share a Public Link

Public sharing has to be turned on for your company and your project first. See [Share Options](https://docs.testomat.io/management/company/administration/#share-options).

1. Open the run and click **Report**.
2. Click **Share**.
3. Pick the **Expiration Date**. It's 7 days by default.
4. Leave **Protect by passcode** on, or turn it off.
5. Click **Share**.
6. Copy the URL and the passcode, and send both.

:::caution

Save the passcode right away. You won't see it again.

:::

To change the settings of a shared report later, click the arrow next to **Share** and select **Sharing Options**.

![Sharing Options in the Share menu of the report](./images/share-a-run-report/2-share-options-option.png)

The report is live. Readers can filter tests by status, search by name, and copy the link with **Copy URL**. People with access to the project can click **Full Report** to open the report in Testomat.io.

![A public run report](./images/share-a-run-report/3-public-report-view.png)

## Stop Sharing

1. Open the report.
2. Click the arrow next to **Share**.
3. Select **Stop Sharing**.

![Stop Sharing in the Share menu of the report](./images/share-a-run-report/4-stop-sharing-option.png)

The public link stops working.

## Next Steps

- [Download a Run Report](https://docs.testomat.io/project/runs/download-a-run-report)
- [Run Report](https://docs.testomat.io/project/runs/run-report)
