---
title: "Examples from a feature"
description: "Turn a Gherkin feature into five reviewed examples for Microcks, without AI."
sidebar_position: 1
---

# Examples from a feature

Turn the Gherkin scenarios your team already writes into examples for Microcks.

The [Quickstart](../quickstart.md) showed that Claims API has no example. You give it five, from the feature of the claims
team, without AI. You leave with a ZIP that Microcks can import.

![Generate five examples from a feature, accept them, check them and approve](../../../static/img/en/examples-from-a-feature.gif)

> **Before you start**
>
> - The sample runs: [Quickstart](../quickstart.md), step 1.

## 1. Look at what you start from

The contract, `samples/docker-compose/contracts/claims-api-1.0.yaml`, declares three operations: declare a claim, read
it, close it.

The scenarios are in `samples/docker-compose/walkthroughs/2-build-examples/1-without-ai/claims.feature`. Here is a
part of it:

```gherkin
@operation:GET_/claims/{claimId}
Scenario: Consulter un sinistre
  When Lina consulte le sinistre <claimId>

  Examples:
    | claimId | policyId | occurredOn | estimatedAmount |
    | CL-71   | POL-1042 | 2026-11-02 | 1850            |
```

Notice two things:

- a tag such as `@operation:GET_/claims/{claimId}` links each scenario to one operation of the contract;
- each row of an `Examples` table will become one example.

## 2. Generate the examples

1. Sign in as `karim`, password `karim-password`. Karim belongs to `claims-team`.
2. Open **Generate** and choose **Examples from a contract**.
3. In the list **API imported in Microcks**, choose Claims API.
4. Under **Scenarios**, drop `claims.feature`.
5. Click **Generate examples**.

![The Generate screen: Claims API chosen as the contract, claims.feature linked to three operations](../../../static/img/en/feature-generate.png)

The **Review** screen opens on your proposal.

## 3. Review them

You see five examples, one per row of the feature:

- `declarer-un-sinistre-1`, `declarer-un-sinistre-2` and `declarer-un-sinistre-3`;
- `consulter-un-sinistre-1`;
- `clore-un-sinistre-1`.

![The Review screen: five examples, the origins of their values, and the content of the selected one](../../../static/img/en/feature-review.png)

Select one. Each value says where it comes from: a cell of the Gherkin table, the contract, or a generator.

**Accept** each example. To see how a refusal works, **Reject** one instead and say why: it will not be delivered.

## 4. Take them away

Click **Preview**. API Foundry checks what is about to leave: the contract is valid, the examples are valid, the bodies
match the contract, no secret is inside.

![The preview: the file to deliver, the reason for each example, and the checks](../../../static/img/en/feature-preview.png)

Click **Approve**, then **Download ZIP**. The sample simulates no Git forge, so there is no pull request to open here.

## Next steps

- [Examples with AI](examples-with-ai.md): fill the value nothing else knows.
- [Generate examples in a pipeline](../../guides/automation/generate-in-a-pipeline.md): do it from CI, without the page.
- [Where a value comes from](../../explanations/where-a-value-comes-from.md): understand what you read in the review.

To replay this tutorial with a script that checks each step, run:

```sh
bash samples/docker-compose/walkthroughs/2-build-examples/1-without-ai/play.sh
```
