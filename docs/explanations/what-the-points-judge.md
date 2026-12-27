---
title: "What the points of a contract judge"
description: "Why there are two totals, how the points differ from the audit, and when a status rises or falls."
sidebar_position: 4
---

# What the points of a contract judge

The points answer one question: can someone call this API with its contract alone? They inform and help to improve. They block
neither a pull request nor a pipeline.

## Two readers, two totals

A person looks at an example, understands, and fills in what is missing. An agent does not guess as well. It reads the
descriptions to choose an operation and its values, it tries again when a call fails, and it follows a format rather than a
sentence.

So one contract has two totals. An idempotency key matters to the agent that tries again, a path without a verb matters to the
person who reads it, and a described field matters to both.

## Points, not an audit

| | Contract points | Audit |
| --- | --- | --- |
| Question | How easy is this contract to use? | Which rules does this contract break? |
| Rules | One grid, the same for every API | The rules your team chose |
| Result | Two totals and two statuses | A list of findings, with their place |
| Can stop a pipeline | No | Yes, with `foundry audit` |

Neither reads the result of the other. A contract can have few findings and few points: it breaks no rule, and it says little.

One grid for everyone is a choice. Two APIs of the catalogue compare only when nobody changes what is counted.

## Every criterion has a reason

A criterion is in the grid because a standard defines it, or because a study measured its effect. The
[reference](../references/contract-points.md) links each one to its proof. What rests on a habit alone weighs little:
2 points, when a criterion with a proof is worth 5 or more.

The studies on agents are recent and often small. They say what to look at. They do not promise a rate of success. And how the
points are shared out between the criteria stays our choice: no study compares them all.

## What stands around the contract is counted apart

A mock to try, examples a person reviewed, a contract compared with real traffic: all of this helps a caller, and none of it is
written in the contract. API Foundry counts it in another total, **With Foundry and Microcks**.

Mixing the two would hide the question. A poor contract would look ready because its mock answers, and two equal contracts would
get different points because of the tools around them. Kept apart, one total says what to write, the other what to switch on.

## When the status rises or falls

| What happens | The points | The status |
| --- | --- | --- |
| The contract gets better | Rise at once | Rises at once |
| The contract gets worse | Fall at once | Falls at once |
| The grid asks for more | Counted again at once | Waits thirty days, marked « to confirm » |
| The contract gets worse during these thirty days | Fall at once | Falls at once |

A team controls its contract, not the grid. This is why a change of the grid leaves time to follow, and a change of the
contract does not. In both cases the page gives the cause.

The grid is still young: a new version may add a criterion or change one. **Why the points moved** then names the grid, not your
contract.

## What a machine cannot see

Each check is a reading of the document, without AI. The same contract gets the same points twice, and anyone can check them
again by hand.

The price is a limit: the points see that a description exists, not that it is clear. A field described as « the id » earns as
much as one well explained. Whether the service does what its contract says is another question, which the tests of Microcks
answer.

## See also

- [Contract points](../references/contract-points.md): look up each criterion, its proof and its check.
- [Earn the points of a contract](../tutorials/check-your-contracts/earn-contract-points.md): correct a contract on the
  sample.
- [Audit rules](../references/audit-rules.md): look up what each rule finds.
