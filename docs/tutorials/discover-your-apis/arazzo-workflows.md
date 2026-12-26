---
title: "Discover Arazzo workflows"
description: "Turn the sessions of insurance advisors into an Arazzo workflow of five steps."
sidebar_position: 3
---

# Discover Arazzo workflows

Turn the calls of a business journey into an Arazzo workflow.

Insurance advisors underwrite companies: they open a case, validate its data, then decide. Nobody wrote that journey down.
API Foundry finds it in the traffic, step by step.

![Build a workflow of five steps from the traffic, then preview the Arazzo file](../../../static/img/en/arazzo-workflows.gif)

> **Before you start**
>
> - The sample runs: [Quickstart](../quickstart.md).

## 1. Start the service and its advisors

From the root of the repository:

```sh
bash samples/docker-compose/walkthroughs/1-discover-with-opentelemetry/3-arazzo-workflow/play.sh
```

Press **Enter** at each pause until the script has replayed the advisors: two rounds of five companies. All the calls
of one session carry the same `x-correlation-id` header.

## 2. Build the workflows

1. Open http://localhost:8084. Sign out if another tutorial left you signed in, then sign in as `karim`, password `karim-password`.
2. Open **Workflows**, then **Build from traffic**.
3. As the contract, give `samples/docker-compose/contracts/underwriting-cases-1.0.0.yaml`.
4. As the correlation header, type `x-correlation-id`. Untick **Fall back to trace_id when the header is missing**.
5. Click **Build the workflows from traffic**.

![Build from traffic: the contract is chosen, the correlation header typed, the fallback unticked](../../../static/img/en/arazzo-build.png)

You see one workflow of five steps, followed by eight sessions, and a shorter variant followed by two: create, read,
decide. That variant is the company nobody knew, which needs no data review.

![The workflow found: five steps, the case identifier passed from one to the next, and the shorter variant](../../../static/img/en/arazzo-workflow.png)

## 3. Read the result

Click **Preview**, then **Download .arazzo.yaml**, and open the file.

![The Arazzo file: every check that applies passed, then the steps with the case identifier passed on](../../../static/img/en/arazzo-file.png)

Notice that:

- an advisor who asked « is it ready? » several times gives one step, not several;
- `caseId`, returned by the first step, feeds every later one.

The traffic holds successful calls only. Retries while a case is not ready and error paths are yours to add.

## Next steps

- [Examples from a feature](../build-examples/examples-from-a-feature.md): give your APIs their examples.
- [Command line](../../references/cli.md): build workflows with `foundry workflows`.
