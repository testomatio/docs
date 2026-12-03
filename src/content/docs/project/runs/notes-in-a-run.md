---
title: Notes in a Run
description: Capture ad-hoc checks as temporary notes during a Testomat.io manual run - for the whole run or for one suite - and turn the useful ones into tests, during the run or from the report.
type: article
url: https://docs.testomat.io/project/runs/notes-in-a-run
head:
  - tag: meta
    attrs:
      name: keywords
      content: notes, temporary tests, ad-hoc testing, exploratory testing, convert note to test, bulk notes, manual run, Testomat.io
---

A note is a temporary test that exists only in the run. Use it for an idea, a corner case, or an ad-hoc check you're not sure belongs in the project yet. If the note proves useful, turn it into a real test.

Notes stay out of your test tree and are marked with a **note** badge in the run, so they're easy to tell apart.

![Diagram: Note lifecycle - note in a run → result → Convert to test → test in a suite, added to the plan](./images/notes-in-a-run/diagram.png)

## Add a Note

| Note for | Where it goes | Button |
| --- | --- | --- |
| The whole run | The run's **Notes** suite | **Create notes +** at the top of the run |
| One suite | Inside that suite | The note icon next to the suite |

1. Open a manual run.
2. Click **Create notes +**, or the note icon next to a suite.
3. In the **Create note** panel, enter the **Note title**.
4. Optional: pick **PASSED**, **FAILED**, or **SKIPPED**, and add a **Result message**.
5. Click **Save note**, or press **Enter**.

![The note icon next to a suite and the Create note panel](./images/notes-in-a-run/1-add-note-in-run.png)

The note shows up in the run.

To add several notes at once:

1. In the **Create note** panel, select **Bulk**.
2. Write one note title per line.
3. Optional: pick a status. It applies to all the notes.
4. Click **Save # notes**, for example **Save 3 notes**.

![Bulk mode with three note titles and the Save 3 notes button](./images/notes-in-a-run/2-bulk-create-notes.png)

To rename a note, double-click its title.

:::note

If there is no note icon next to the suites, click the extra menu (`⋯`) above the test list and select **Show Creation Buttons**.

:::

## Turn a Note into a Test

You can convert a note during the run or after it, from the run report. Everything carries over: the title, status, message, defects, metafields, and attachments.

1. Open the note in the run, or find it in the run report.
2. Click **Convert to test**.
3. Find the suite by title, or pick it from the tree.
4. Click **Select**.
5. Edit the title and add a description, if you need to.
6. Click **Save test**.

![The Convert to test button on a note in the run](./images/notes-in-a-run/3-convert-note-to-test.png)

The note becomes a test in that suite, both on the **Tests** page and in the run. If the suite is part of a test plan, the plan includes the new test too.

In a finished run, each note in the run report has its own **Convert to test** button.

![Convert to test next to the notes in the run report](./images/notes-in-a-run/4-convert-to-test-in-report.png)

## Next Steps

- [Create a Test in a Run](https://docs.testomat.io/project/runs/create-a-test-in-a-run)
- [Run Report](https://docs.testomat.io/project/runs/run-report)
