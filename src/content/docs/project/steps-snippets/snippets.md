---
title: Snippets
description: Save several steps or a block of text as a Testomat.io snippet, find it on the Snippets tab, and insert it into a test or suite.
type: article
url: https://docs.testomat.io/project/steps-snippets/snippets
head:
  - tag: meta
    attrs:
      name: keywords
      content: snippets, create snippet, insert snippet, reusable steps, test data, Autocomplete Snippets, Option + Space, Ctrl + Space, Testomat.io
---

A snippet is a ready-made block of steps that you save once and add to any test with one shortcut.

For example, many tests start with logging in. Save the three login steps as a snippet, and you add them to each new test in a second instead of typing them again. A snippet can also keep test data, such as a list of test accounts.

A step is one line. A snippet is several lines that go together.

![One snippet with three login steps added to three tests with the Option + Space shortcut](./images/snippets/snippet-reuse.png)

## Create a Snippet

1. Go to the **Steps** page.
2. Click **New** at the top right.
3. Select **Snippet**.
4. Type a name in **Title**.
5. Add the steps in **Steps**.
6. Click **Save**.

![The New menu on the Steps page with Snippet selected](./images/snippets/1-new-snippet-option.png)

In **Steps**, type `*` to pick steps from the database, and press **F1** to see all editor commands. The field supports Markdown.

![The New Snippet panel with the Title, the steps, and the hint about the shortcut](./images/snippets/2-new-snippet-panel.png)

The snippet appears on the **Snippets** tab of the **Steps** page. You can open and change it there any time.

## Insert a Snippet into a Test

1. Open the test or suite in the editor.
2. Put the cursor where the snippet goes.
3. Press **Option + Space** on macOS or **Ctrl + Space** on Windows and Linux.
4. Select the snippet in the list.

![The suggestion list in the Markdown editor of a test](./images/snippets/3-insert-snippet.png)

The steps of the snippet appear in the test.

To turn snippet suggestions on or off, use **Autocomplete Snippets** in the editor options. See [Classical Test Case Editor](https://docs.testomat.io/project/tests/classical-test-case-editor#editor-options).

## Next Steps

- [Reuse Steps in Tests](https://docs.testomat.io/project/steps-snippets/reuse-steps-in-tests)
- [Create a Test](https://docs.testomat.io/project/tests/create-a-test)
