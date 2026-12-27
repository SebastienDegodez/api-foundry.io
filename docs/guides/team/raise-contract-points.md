---
title: "Raise the points of your own API"
description: "Find what brings the most points to a contract, correct it, and check the new status."
sidebar_position: 3
---

# Raise the points of your own API

Correct first what helps the agents and the people who call your API the most.

## Prerequisites

- An OpenAPI contract, imported in Microcks and listed in the catalogue.
- Your team owns the API. Anyone else in the company reads the totals and the status, not what to correct.

## 1. Read what to correct

Open the API in the **Catalogue**, then the tab **Quality**. **Correct first** gives the correction that brings the most: click
it to open its criterion.

**Where the points are** goes family by family, with what is left to correct in each. Open a family to see its criteria:
**Earned**, **Partial** or **To do**. Open a criterion to read why it counts, what to do, and the places in the contract. A bonus
you do not have says **Extra**: its absence costs nothing.

A correction marked **Lifts the status** comes with a limit: the status stays lower until you correct it, whatever the points.

## 2. Correct the contract

Change the contract in its repository, not in Microcks. These four often bring the most points:

| To correct | In the contract |
| --- | --- |
| A field without description | `description`, on the field or on its schema |
| A rule written in prose alone | `enum`, `pattern`, `format` or `maxLength` |
| A content without example | `example` or `examples`, accepted by the schema |
| An operation without its expected errors | the responses `400`, `401`, `403` and `404` that apply |

For the examples, **Generate the examples**, in their criterion, opens the screen that proposes them. Examples that stay in a separate file for
Microcks do not count: the points look at the contract alone.

## 3. Check the points

Import the new contract in Microcks as you do today, then open **Operations** and **Quality** again. The points are counted when a member of the
owner team opens the page. **Why the points moved** names each criterion that changed,
once you open its line.

The other people of the company see the new status at once after that. When nobody of your team opens the page, it changes the
next time the catalogue reads Microcks.

## 4. Follow several APIs

- In the **Catalogue**, set **Sort** to **points for the agents** or **points for the humans**.
- In a terminal, `foundry apis` shows the status for the agents of each API, and `foundry apis --json` gives both.

## 5. Ask your agent

Connect your agent from the page **For agents**, then ask it, for example:

> Read the points of Order API and correct its contract, starting with what brings the most.

| Tool | What the agent reads |
| --- | --- |
| `search_apis` | The two statuses of each API found, to choose the one that is ready |
| `get_contract_score` | What the tab **Quality** shows, with your rights: what to correct, why and where if your team owns the API |

The agent changes the contract in your repository. You review the change, and the points move once the contract is in Microcks.

## 6. Switch on what is around the contract

**With Foundry and Microcks** counts apart what is not written in the contract: a mock that answers, reviewed examples, a
contract compared with the traffic. The owner team reads there the points of each need, to know what to switch on.

## Troubleshooting

### The API shows no points

It has no OpenAPI contract, or it has no owner team. The points cover neither the APIs of events nor GraphQL nor gRPC.

### The points did not move after the import

Check the version under the totals. The page scores the most recent version that Microcks serves: an older number does not
replace it.

The last points also stay when the new contract cannot be read, or when Microcks takes too long to answer. In the second
case, open the page again.

### The status says « to confirm »

The grid asks for more than before. The page gives the last day of the status, and what it takes to keep it.

## Next steps

- [Contract points](../../references/contract-points.md): look up what each criterion checks.
- [What the points of a contract judge](../../explanations/what-the-points-judge.md): understand when a status rises or falls.
- [Choose the audit rules of your team](choose-audit-rules.md): ask for more than the grid, with rules of your own.
