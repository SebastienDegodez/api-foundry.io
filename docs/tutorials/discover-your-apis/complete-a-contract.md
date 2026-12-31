---
title: "Complete an existing contract"
description: "Compare a contract with the traffic of its service, decide who is right for each gap, and get the updated contract."
sidebar_position: 2
---

# Complete an existing contract

Bring a contract up to date with its service, one decision at a time.

This time the plant-care service has a contract, but the service moved on without it. You compare the two, say who is
right for each gap, and download the updated contract.

![Settle two gaps between a contract and its traffic, then read the one line that changes](../../../static/img/en/complete-a-contract.gif)

> **Before you start**
>
> - [A contract from the traffic](contract-from-traffic.md): you have seen how the traffic reaches API Foundry.

## 1. Start the service and its traffic

From the root of the repository:

```sh
bash samples/docker-compose/walkthroughs/1-discover-with-opentelemetry/2-complete-a-contract/play.sh
```

Press **Enter** at each pause until the script has replayed the traffic. This time the service is called
`greenhouse-api`, like the contract in Microcks, so API Foundry binds the two by name.

The contract knows three statuses (`seedling`, `growing`, `ready`) and says that every plant has a species.

## 2. See the gaps

Sign in to http://localhost:8084 as `nadia`, password `nadia-password`, then open **Quality** and click the
type **Traffic**.

You see five divergences, on three levels:

| Gap | Level |
| --- | --- |
| The field `moisture` is not declared, on two operations | Info |
| The 404 response is not declared | Warning |
| `status` holds `flowering`, outside the enumeration | Error |
| `species` is null for one plant | Error |

![The Quality screen, type Traffic: five divergences, two of them errors for clients](../../../static/img/en/complete-gaps.png)

In the tab **Traffic coverage**, you also see that `POST /plants/{plantId}/waterings` is called but not in the contract.

## 3. Decide who is right

Back in **Findings**, click a line of `GET /plants/{id}`, then **Examine**. All the divergences of that operation open together, and **Who is
right?** settles one at a time.

Start with the species. Every plant should have one: the service is wrong.

1. In the list **Divergence**, choose `200 · species`.
2. Choose **The implementation looks wrong**.
3. Click **Propose the Microcks test**.

Your decision appears with your name, and a link to run the Microcks test of this operation.

## 4. Get the updated contract

Stay on the same screen for the status. Plants do flower: the contract is late.

1. In the list **Divergence**, choose `200 · status`.
2. Choose **The contract is outdated**.
3. Click **Create PR on git**.

![Who is right? The divergence 200 · status is selected, with The contract is outdated](../../../static/img/en/complete-who-is-right.png)

Your decision is kept, and you see the only line that changes:

![The change of the contract: flowering joins the enumeration of status](../../../static/img/en/complete-change.png)

API Foundry also warns that the change is risky for clients, since they may receive a value they do not know, and
suggests a new version of the contract.

Every check passed. The sample simulates no Git forge, so click **Download fixed contract**.

Only the divergence you settled in favour of the service changed the contract.

## Next steps

- [Discover Arazzo workflows](arazzo-workflows.md): find a business journey in the traffic.
- [When the contract and the traffic disagree](../../explanations/contract-and-traffic.md): understand why API Foundry asks
  you instead of choosing.
