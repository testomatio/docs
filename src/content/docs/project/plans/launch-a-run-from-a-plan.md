---
title: Launch a Run from a Plan
description: Start a manual, automated, or mixed run from a Testomat.io test plan with the Launch button, or run an automated plan from the command line with its plan ID.
type: article
url: https://docs.testomat.io/project/plans/launch-a-run-from-a-plan
head:
  - tag: meta
    attrs:
      name: keywords
      content: launch run from plan, Launch button, plan ID, automated plan CI, mixed plan, manual plan, testomatio reporter filter plan, Testomat.io
---

Once a plan is saved, you can run it as often as you need. Each launch creates a new run with the same tests.

1. Open the plan.
2. Click **Launch** at the top right.
3. Set the run options.
4. Launch the run.

![The Launch button at the top of the plan panel](./images/launch-a-run-from-a-plan/1-launch-plan-button.png)

Testomat.io opens a new run of the same type as the plan, with your plan already selected. For the run options, see:

- [Launch a Manual Run](https://docs.testomat.io/project/runs/launch-a-manual-run)
- [Launch a Mixed Run](https://docs.testomat.io/project/runs/launch-a-mixed-run)
- [Report Automated Tests](https://docs.testomat.io/project/runs/report-automated-tests)

:::note

In an automated plan, **Launch** works once CI is set up. See [Continuous Integration](https://docs.testomat.io/integrations/continuous-integration/).

:::

## Run an Automated Plan from the Command Line

Each plan has an ID. It's at the top of the plan panel, for example **Plan 0f9a2db9**. Use it to run only the tests of this plan:

`TESTOMATIO={API_KEY} npx @testomatio/reporter run 'actual run command' --filter 'testomatio:plan={Plan_ID}'`

- `{API_KEY}`: your Testomat.io Reporting API key.
- `{Plan_ID}`: the plan ID.
- `'actual run command'`: the command of your test framework, for example `npx codeceptjs`.

The tests need IDs for this. To add them, import your tests with the `--update-ids` option.

## Next Steps

- [Run Report](https://docs.testomat.io/project/runs/run-report)
- [Plan Types](https://docs.testomat.io/project/plans/plan-types)
