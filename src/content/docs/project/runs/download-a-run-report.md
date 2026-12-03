---
title: Download a Run Report
description: Save Testomat.io run reports as a spreadsheet, one run or several in one file, or as a PDF with failure details for sharing and audits.
type: article
url: https://docs.testomat.io/project/runs/download-a-run-report
head:
  - tag: meta
    attrs:
      name: keywords
      content: download run report, export spreadsheet, XLSX, export PDF, run report PDF, failed tests details, Testomat.io
---

To use the results outside Testomat.io, for an audit, a retro, or a colleague without access, download the report as a spreadsheet or a PDF.

| Format | Good for |
| --- | --- |
| **Spreadsheet (XLSX)** | Working with the data, combining several runs in one file |
| **PDF** | A fixed record for stakeholders, audits, and reviews |

## Download a Spreadsheet

To download one run:

1. Open the run and click **Report**.
2. Click the extra menu (`⋯`) at the top right.
3. Select **Download as Spreadsheet**.

![Download as Spreadsheet in the extra menu of the report](./images/download-a-run-report/1-export-as-spreadsheet-option.png)

To download several runs in one file:

1. On the **Runs** page, click the **Multi-select** icon and select the runs.
2. Click the extra menu (`⋯`) in the bottom panel.
3. Select **Download**.

![Download in the extra menu of the bulk actions panel](./images/download-a-run-report/2-export-multiple-runs-option.png)

## Export a PDF

1. Open the run.
2. Click the extra menu (`⋯`) in the run panel or in the full report.
3. Select **Export as PDF**.

![Export as PDF in the extra menu of the report](./images/download-a-run-report/3-export-pdf-option.png)

The PDF holds the run's results and execution details.

## Failed Tests Details

The PDF has a **Failed tests details** section, so people outside Testomat.io can see why each test failed. Each failed test shows these blocks, in the same order as the run report:

| Block | What it shows |
| --- | --- |
| **Failure** | The failure message |
| **Meta** | The meta data of the test |
| **Stacktrace** | The first 10 and the last 10 lines |
| **Steps** | The steps and their statuses |
| **Artifacts** | The names of the attached files |

For a manual test, the report shows all preconditions and steps, and which of them are checked. The expected result of a step shows on its own line.

:::note

The PDF shows the file names of screenshots, not the images. To see the screenshots, open the run in Testomat.io.

:::

## Next Steps

- [Share a Run Report](https://docs.testomat.io/project/runs/share-a-run-report)
- [Run Report](https://docs.testomat.io/project/runs/run-report)
