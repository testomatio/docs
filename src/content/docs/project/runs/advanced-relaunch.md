---
title: Advanced Relaunch
description: Pick exactly which tests of a Testomat.io run to rerun - choose the run type, start a new run or reuse the same one, and keep results and assignees.
type: article
url: https://docs.testomat.io/project/runs/advanced-relaunch
head:
  - tag: meta
    attrs:
      name: keywords
      content: advanced relaunch, rerun selected tests, create new run, keep values, keep assignees, run type, select all, Testomat.io
---

Advanced Relaunch lets you choose which tests to rerun and how the new run is set up. Use it to rerun only the failed tests, check automated tests by hand, or start fresh with the same testers.

## Relaunch Selected Tests

1. Go to the **Runs** page.
2. Open the run's extra menu (`⋯`).
3. Select **Advanced Relaunch**.
4. Optional: give the relaunch a title.
5. Pick the run type in the dropdown at the top right.
6. Choose the options you need (see the tables below).
7. Select the tests to rerun. Use the status filters, search, and sort to find them.
8. Click **Relaunch**.

![The Advanced Relaunch window with Create new run, Keep values, and Keep assignees](./images/advanced-relaunch/1-advanced-relaunch-add-options.png)

## Create New Run

![Diagram: Create new run on or off - run → Advanced Relaunch → On: new run with a new ID, the original stays as it was; Off: the same run, the selected tests go back to Pending](./images/advanced-relaunch/diagram.png)

| | **On** | **Off** |
| --- | --- | --- |
| **Run** | A new run with a new ID. The original stays as it was. | The same run, with the same ID. |
| **Selected tests** | Included and reset to **Pending** | Reset to **Pending** |
| **Unselected tests** | Not included | Keep their results |

Selecting all tests and selecting none do the same thing: every test is included.

## Keep Values and Keep Assignees

These options work only when **Create new run** is on.

| Option | On | Off |
| --- | --- | --- |
| **Keep values** | Tests bring their Passed, Failed, or Skipped results into the new run | Tests start as **Pending** |
| **Keep assignees** (on by default; manual and mixed runs) | Each test keeps its tester, and those testers join the new run | Tests start with no tester |

You become the owner of the new run.

## Run Type

The tests you select decide which run types you can choose.

| Selected tests | Run types |
| --- | --- |
| Automated only | **Manual** or **Automated** |
| Manual and automated | **Manual** or **Mixed** |

![The run type dropdown with Manual and Mixed](./images/advanced-relaunch/2-test-type-relaunch.png)

This way, you can go straight from CI results to checking the same tests by hand. When the relaunch finishes, test statuses are recalculated, so their Passed and Failed history stays correct.

## Select All Tests

The checkbox at the top of the list and the **Select All** option in its dropdown both select every test that matches the current filter, for example, only failed tests.

| | **Checkbox** | **Select All** |
| --- | --- | --- |
| Switch to another filter | Keeps the selection until you select tests in the new filter | Moves the selection to the new filter |
| Add single tests from another status | Yes | No |
| Clear the selection | Clear the checkbox | Select **None** |

![The Select All and None options above the test list](./images/advanced-relaunch/3-select-tests-for-relaunch.png)

:::note

The checkbox selects only the tests loaded on the page. Scroll to the end of the list first, so nothing is left out.

:::

## Next Steps

- [Relaunch a Run](https://docs.testomat.io/project/runs/relaunch-a-run)
- [Run Report](https://docs.testomat.io/project/runs/run-report)
