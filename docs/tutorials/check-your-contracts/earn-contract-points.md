---
title: "Earn the points of a contract"
description: "Take a contract from 46% to 92% for the agents that call it, in three corrections, and read what each one brings."
sidebar_position: 2
---

# Earn the points of a contract

Take a contract from « Machine-readable » to « Agent-native » in three corrections, and see the points each one brings.

API Foundry counts how easy a contract is to use, once for an AI agent and once for a person. You start from Order API, which
the sample already holds. You correct what the page asks for, and read the points again.

![Order API goes from 46% to 64%, 78%, then 92% for the agents, and the page says why the points moved](../../../static/img/en/contract-points.gif)

> **Before you start**
>
> - The sample runs: [Quickstart](../quickstart.md).

## 1. Read the points

1. Open http://localhost:8084. Sign out if you are still `karim`, then sign in as `nadia`, password `nadia-password`. Her
   team, `payments-team`, owns Order API.
2. Open **Catalogue**, then **Quality**, at the top. The row of **Order API** shows « Machine-readable · 46% » under
   **Agent points** and « Almost ready · 65% » under **Human points**.
3. Click **Order API**. Its page opens on the tab **Quality**.

The page gives both totals, then **Correct first**: the correction that brings the most. **Where the points are** follows, with
one bar for the agents and one for the humans in each family of criteria.

![Order API has 65 points of 139 for the agents and 80 of 123 for the humans; describing 7 fields would bring 15 points to each](../../../static/img/en/points-start.png)

## 2. Say what the fields mean

Under **Correct first**, click **Describe 7 fields or parameters**. It opens its criterion in its family below: why it counts,
what to do, and where in the contract.

![The criterion « Fields and parameters described », open: 0 points of 15, 7 fields to describe, and the first five of them](../../../static/img/en/points-criterion.png)

An agent chooses the value of a field from its description, and a person asks your team when there is none.

Version 1.4 describes them all, and explains the operation in more than its summary. It also states what two texts can hold:

```yaml
id:
  type: string
  pattern: "^C-[0-9]+$"
  description: The number to give to follow the order.
```

Import it:

```sh
curl -fsSLO https://raw.githubusercontent.com/SebastienDegodez/api-foundry.io/main/static/samples/order-api-1.4.yaml
curl -F "file=@order-api-1.4.yaml" "http://localhost:8585/api/artifact/upload?mainArtifact=true"
```

API Foundry reads Microcks every minute on this sample, and scores what changed. Wait a minute, then load the page of Order API
again and open **Quality**:

| | Before | After | What brought the points |
| --- | --- | --- | --- |
| Agents | 65 / 139, Machine-readable | 90 / 139, Machine-readable | 15 for the fields, 5 for the operation, 5 for the permitted values |
| Humans | 80 / 123, Almost ready | 100 / 123, Ready | 15 for the fields, 5 for the operation |

![Order API 1.4 has 90 points of 139 for the agents and 100 of 123 for the humans](../../../static/img/en/points-described.png)

The line under the points names the version they come from. While API Foundry counts the points of a newer one, the page says so.

## 3. Let an agent recover

An agent tries again when a call fails. Without a key, it may create the order twice; without a stable error, it does not
know what to correct. Version 1.5 adds four things to `POST /orders`:

| Added | What it changes |
| --- | --- |
| A header `Idempotency-Key` | The same order sent twice is created once |
| Errors in `application/problem+json` | The reason is always in the same field |
| A response 409 | After a doubt, one knows that the order exists already |
| A response 429 with `Retry-After` | The agent knows that it must wait, and how long |

```sh
curl -fsSLO https://raw.githubusercontent.com/SebastienDegodez/api-foundry.io/main/static/samples/order-api-1.5.yaml
curl -F "file=@order-api-1.5.yaml" "http://localhost:8585/api/artifact/upload?mainArtifact=true"
```

A minute later, load **Quality** again. The agents go from 64% to 78%, **Agent-ready**: 115 points of 146. The humans win 5 points, for the
409 alone: the rest helps a program more than a reader.

## 4. Say where to call, and with which token

The contract still gives no address and no way to sign in. Version 1.6 adds both, with a contact, and moves to
OpenAPI 3.1, whose schemas the tools of agents read as they are:

```yaml
openapi: 3.1.0
servers:
  - url: https://orders.example.com
    description: Production
security:
  - bearer: []
```

A secured operation can also refuse a caller, so this version declares the 401.

```sh
curl -fsSLO https://raw.githubusercontent.com/SebastienDegodez/api-foundry.io/main/static/samples/order-api-1.6.yaml
curl -F "file=@order-api-1.6.yaml" "http://localhost:8585/api/artifact/upload?mainArtifact=true"
```

A minute later, load **Quality** again. The agents reach **145 / 156, Agent-native · 92%**, and the humans **121 / 127,
Exemplary · 95%**. What is left is worth less: a group for the operation, a link to a guide, a licence.

The total for the agents grew from 146 to 156. Now that the contract declares an address and a scheme, there is something to
judge: is the connection encrypted, and is the authentication safe?

## 5. Read why the points moved

At the bottom of the points, open **Why the points moved**. It keeps one line for each change. Click a line to read the points
before and after, and the criteria behind them.

![Three lines, open, one for each version: 1.6, 1.5 and 1.4, each with its criteria and its points](../../../static/img/en/points-moves.png)

A contract that gets worse loses its points the same way, at once, and the line names what it lost.

## 6. See what is counted apart

Under the points, **With Foundry and Microcks: +5** has a total of its own. Order API has an owner team, and that is all: Microcks
holds no example a mock could answer with, nobody reviewed one, and no repository tells API Foundry what changed between two versions.

![Order API gains 5 points of 45 with Foundry and Microcks: its owner team is known, the five other needs bring nothing yet](../../../static/img/en/points-contribution.png)

The examples written in the contract count in its own points. This need counts the ones Microcks can answer with.

This total never changes the points of the contract. It shows your team what is left to switch on.

## 7. Score a contract before you import it

With the command `foundry` ([command line](../../references/cli.md)), read the same points from a file. Nothing is sent, nothing is kept:

```sh
foundry score order-api-1.6.yaml
```

It gives the two totals, then what is left to correct, the most useful first.

## What the points do not say

The points say that a description is there, not that it is right. They come from the contract alone: API Foundry does not
call the service to count them.

To start again, delete versions 1.4 to 1.6 of Order API in Microcks.

## Next steps

- [Raise the points of your own API](../../guides/team/raise-contract-points.md): do the same on a contract you wrote.
- [Contract points](../../references/contract-points.md): look up each criterion, its proof and its check.
- [What the points of a contract judge](../../explanations/what-the-points-judge.md): understand why the points are not an
  audit.
