---
title: "A contract from the traffic"
description: "Let API Foundry observe a service that has no contract, and get the OpenAPI document its traffic implies."
sidebar_position: 1
---

# A contract from the traffic

Get the OpenAPI contract of a service nobody documented, from its OpenTelemetry traffic.

The sample runs a small plant-care service without a contract. API Foundry reads its traces, proposes the paths, then
writes the contract. It keeps the structure of the calls, never their values.

![Confirm three paths, preview the contract of greenhouse-lab, accept it](../../../static/img/en/contract-from-traffic.gif)

> **Before you start**
>
> - The sample runs: [Quickstart](../quickstart.md).

## 1. Start the service and its traffic

From the root of the repository:

```sh
bash samples/docker-compose/walkthroughs/1-discover-with-opentelemetry/1-contract-from-traffic/play.sh
```

The script does three things, and waits for **Enter** between steps:

1. it starts the stack, and restarts the API of Foundry so that no older traffic remains;
2. it starts the service under the name `greenhouse-lab`;
3. it plays a user: list the plants, read them, plant one, water two, ask for an unknown one.

The service sends its OpenTelemetry traces to a Collector, which passes them to API Foundry. The script tells you that
the flow `greenhouse-lab` is unmatched: no contract bears that name.

Leave the script open on that pause.

## 2. Confirm the paths

1. Open http://localhost:8084. Sign out if you are still `karim`, then sign in as `nadia`, password `nadia-password`.
2. Open **Settings** › **Sources**, then find **Path patterns**.

API Foundry read calls to individual plants and proposes the pattern behind them: `/plants/{id}`. You also see
`/plants` and `/plants/{plantId}/waterings`.

![The path patterns: three patterns to confirm, with the calls behind each one](../../../static/img/en/traffic-path-patterns.png)

Click **Confirm** on each one. Only a confirmed pattern becomes an operation of the contract.

## 3. Build the contract

1. Open **Examples** and choose **Contract from traffic**.
2. Under **Flow**, choose `greenhouse-lab`.
3. Click **Preview changes**.

You see four operations, with their parameters and their schemas, and every check passed.

![The proposed contract: the fields of each operation, how often they were seen and their types](../../../static/img/en/traffic-preview.png)

Click **Download OpenAPI**. Open the file: it describes the structure of the calls, and holds none of the values that
travelled.

## 4. Find it in the overview

Open **Overview**, then **Proposed contracts**. The contract of `greenhouse-lab` waits for the team: **Read** it, then
**Accept** it.

![The overview: the contract of greenhouse-lab waits for a decision](../../../static/img/en/traffic-proposed-contract.png)

## Next steps

- [Complete an existing contract](complete-a-contract.md): run the same service with a contract that lags behind.
- [Send traffic from an OpenTelemetry Collector](../../guides/traffic/send-traffic.md): do this with your own services.
- [When the contract and the traffic disagree](../../explanations/contract-and-traffic.md): understand what traffic can
  prove.
