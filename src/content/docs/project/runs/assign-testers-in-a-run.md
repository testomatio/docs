---
title: Assign Testers in a Run
description: Share the work of a Testomat.io manual run - add testers to the run, split tests between them automatically, assign suites and tests by hand, and find results nobody has picked up.
type: article
url: https://docs.testomat.io/project/runs/assign-testers-in-a-run
head:
  - tag: meta
    attrs:
      name: keywords
      content: assign testers, assign users to run, auto-assign, distribute tests, assign suite, reassign tests, unassigned filter, Testomat.io
---

A run with several testers goes faster when everyone knows which tests are theirs. Add people to the run, then split the tests automatically or by hand.

## Add Testers to the Run

The person who creates the run is its manager. Everyone else joins when you assign them.

1. In the **New Manual Run** panel, click **Assign more users**.
2. In the **Assign to** field, pick the testers.
3. Choose how to split the tests in **Auto-Assign** (see the table below).
4. Click **Launch**.

![The Assign to field with the list of project users](./images/assign-testers-in-a-run/1-assign-users-to-run.png)

| Auto-Assign | What happens |
| --- | --- |
| **None** | Nobody gets tests automatically. Testers pick their own, or the manager assigns them during the run. |
| **Prefer test assignee** | Each test goes to the person already assigned to it on the **Tests** page. |
| **Randomly distribute tests between team members** | Each test goes to a random tester, so the load can be uneven. |
| **Evenly distribute tests between team members** | Tests are split equally between the testers. |

Each tester sees their name on their tests as soon as the run opens.

## Assign Tests by Hand

1. Open the run and click **Edit**.
2. Click **Assign tests manually** next to the **Assign to** field.
3. Select the tests or suites.
4. Click **Assign to** and pick a tester.
5. Click **Done**.
6. Click **Save**.

![The Assign tests manually window with a suite and its tests selected](./images/assign-testers-in-a-run/2-assign-manually.png)

The selected tests now belong to that tester. To give a test to someone else, repeat the steps and pick another tester. To take a test away from everyone, pick **Unassigned**.

## Reassign Tests During the Run

You can also change who owns a test right on the execution screen. These options show up when the run has two or more testers.

To reassign one test:

1. Open the test in the run.
2. Click the tester's avatar next to the test title.
3. Pick another tester, or **Unassigned**.

To reassign several tests at once:

1. Click the **Multi-Select** icon next to the run title.
2. Select the tests.
3. In the bottom panel, click the assign icon next to **SKIPPED**.
4. Pick a tester.
5. Confirm the change.

The tests move to the new tester, and their avatar changes in the list.

## Find Unassigned Results

In the run panel on the **Runs** page, click the grey **Unassigned** avatar next to the status counters. The list shows only the tests nobody owns yet. Click the avatar again to clear the filter.

To see the tests of one tester, click their avatar instead.

The filter works together with the other filters. For example, you can look for unassigned tests that are still pending.

:::note

In a mixed run, automated tests are never assigned, so they show under **Unassigned** too. Add the manual filter to see only manual tests.

:::

## Next Steps

- [Set Test Results](https://docs.testomat.io/project/runs/set-test-results)
- [Track Test Time](https://docs.testomat.io/project/runs/track-test-time)
