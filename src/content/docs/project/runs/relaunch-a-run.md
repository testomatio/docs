---
title: Relaunch a Run
description: Run the tests of a Testomat.io run again - relaunch a manual run, rerun failed or all automated tests on CI, pick a CI profile, check automated tests by hand, or launch a copy and keep the original results.
type: article
url: https://docs.testomat.io/project/runs/relaunch-a-run
head:
  - tag: meta
    attrs:
      name: keywords
      content: relaunch run, rerun failed tests, relaunch on CI, CI profile, relaunch manually, launch a copy, copy run, Testomat.io
---

When a bug is fixed and you need to check the tests again, relaunch the run instead of building a new one. A relaunch updates the same run. A copy starts a new run and leaves the old results as they are.

![Diagram: Relaunch or copy - Relaunch → the same run, new results replace the old ones; Launch a Copy → a new run, the original keeps its results](./images/relaunch-a-run/diagram.png)

| Option | Run type | What it does |
| --- | --- | --- |
| **Relaunch** | Manual | Reopens the run with all tests and their current results |
| **Relaunch Failed on CI** | Automated, mixed | Reruns only the failed automated tests on CI |
| **Relaunch All on CI** | Automated, mixed | Reruns all automated tests on CI |
| **Relaunch Manually** | Automated, mixed | Opens every test, manual and automated, for checking by hand |
| **Launch a Copy** | Manual, mixed | Creates a new run with the same tests |
| **Launch a Copy Manually** | Automated, mixed | Creates a new run to check the same tests by hand |
| **Advanced Relaunch** | Any | Lets you pick the tests and the options. See [Advanced Relaunch](https://docs.testomat.io/project/runs/advanced-relaunch). |

## Relaunch a Run

1. Go to the **Runs** page.
2. Open the run.
3. Click the extra menu (`⋯`).
4. Select the relaunch option you need.

![Relaunch and Advanced Relaunch in the extra menu of a run](./images/relaunch-a-run/1-relaunch-options.png)

A manual relaunch opens the run so you can change results. When you're done, click **Finish Run**, and the report updates with the new results.

On CI, the pipeline starts again on its own. In a mixed run, the manual tests open in the UI while the automated tests rerun on CI. The run keeps its ID.

## Relaunch on CI

For an automated run, you can choose the CI to run the tests on. After you click **Relaunch**, the **Relaunch Run on CI** window opens.

1. In **Select Profile**, select the CI profile. By default, it's the profile of the original run.
2. Check the values in **Configuration**, such as the `ref` branch. To see all values of the profile, click **See config values**.
3. Click **Launch Run**.

![The Relaunch Run on CI window with Select Profile and Configuration](./images/select-ci-profile.png)

The CI starts the tests, and the results come back to the run.

If the profile has no settings, you see the message "No settings for" and the profile name. Check the profile in **Settings** → **Continuous integration**.

To relaunch on the same CI without changes, select **Relaunch Failed on CI** or **Relaunch All on CI** in the extra menu of the run.

![Relaunch Failed on CI and Relaunch All on CI in the extra menu of a run](./images/relaunch-on-ci.png)

## Launch a Copy

To check the same tests again and keep the old results, launch a copy.

1. Open the extra menu (`⋯`) of the run.
2. Select **Launch a Copy**. For an automated or mixed run, select **Launch a Copy Manually**.
3. Set the results and click **Finish Run**.

Both runs are now on the **Runs** page: the original with its old results, and the copy with **Copy** in its title and the new results.

![The original run and its copy on the Runs page](./images/relaunch-a-run/2-a-run-and-a-copy.png)

If the original run belongs to a RunGroup, the copy goes into the same group. For a mixed run on CI, **Launch a Copy** starts the copy right away with the same settings, CI included.

## Next Steps

- [Advanced Relaunch](https://docs.testomat.io/project/runs/advanced-relaunch)
- [Compare Runs](https://docs.testomat.io/project/runs/compare-runs)
