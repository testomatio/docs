---
title: Group Scenarios with Gherkin Rules
description: Use the Gherkin Rule keyword in a Testomat.io BDD project. Every scenario inside a Rule becomes a test, a Rule can have its own Background, and tests keep their Rule when you rename them.
type: article
url: https://docs.testomat.io/project/tests/gherkin-rules
head:
  - tag: meta
    attrs:
      name: keywords
      content: Gherkin Rule, Rule keyword, BDD, feature file, Background, scenarios, business rules, Testomat.io
---

A `Rule` groups the scenarios that check one business rule. Testomat.io reads `Rule` blocks in your feature files and turns every scenario inside them into a test, the same way it does with plain scenarios.

## Add a Rule

1. Open a test in a BDD project.
2. Click **Edit**.
3. On the **Gherkin** tab, add a `Rule:` line above the scenario. Add a `Background:` under the `Rule:` line if the scenarios of this Rule need common steps.
4. Click **Save**.

![A Rule with its own Background above a scenario in the Gherkin editor](./images/gherkin-rules/1-rule-in-editor.png)

A feature file with Rules looks like this:

```gherkin
Feature: Jobs

  Background:
    Given I am logged in

  Scenario: Plain scenario

  @bank
  Rule: Bank jobs go first

    Background:
      Given jobs are listed

    Scenario: Bank job on top
```

Each scenario shows in the suite as a test, including the scenarios inside the Rule.

## Parts of a Rule

| Part | What happens |
| --- | --- |
| **Scenarios after a `Rule:` line** | They belong to that Rule. Put plain scenarios before the first Rule. |
| **Tags and description of a Rule** | They stay on the Rule in the feature text. |
| **Feature `Background`** | It applies to every test in the suite. |
| **Rule `Background`** | It applies only to the tests of that Rule. |

Testomat.io adds the steps of a Rule `Background` to the steps of its tests. When you open a test, you see the full scenario.

## Keep Tests in Their Rule

Testomat.io keeps the Rule of each test in the feature text. Because of this:

| You do this | What happens |
| --- | --- |
| Rename a test | The test stays in its Rule, with its Rule `Background`. |
| Add a new test, or move a test in from another suite | The test goes before the first Rule. It does not join a Rule by accident. |
| Drag a test to a new position in the tree | The test keeps its Rule. |

To move a test into a Rule or out of it, edit the feature text and move the scenario there.

## Next Steps

- [BDD Test Case Editor](https://docs.testomat.io/project/tests/bdd-test-case-editor)
- [Converting to BDD](https://docs.testomat.io/project/tests/converting-to-bdd)
- [Steps](https://docs.testomat.io/project/steps-snippets/steps)
