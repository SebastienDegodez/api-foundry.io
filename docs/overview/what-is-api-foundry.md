---
title: "What is API Foundry?"
description: "What API Foundry produces, how it works, and what each role gets from it."
sidebar_position: 1
---

# What is API Foundry?

API Foundry makes the contracts and the examples of your APIs from what you already have, and waits for your review.

Microcks turns examples into mocks and tests. Writing those examples by hand is slow, and they go out of date as soon as
the contract or the service changes. API Foundry writes them for you, and tells you where each value comes from.

![The overview of a team: what waits for a decision, the contracts, and the gaps between contracts and traffic](../../static/img/en/start-overview.png)

## How it works

```mermaid
flowchart LR
  C[OpenAPI contracts] --> F
  G[Gherkin scenarios] --> F
  T[Non-production traffic] --> F
  F[API Foundry<br/>proposes] --> R{You decide}
  R -->|pull request or ZIP| M[(Microcks<br/>mocks and tests)]
```

## Capabilities

| Capability | You get |
| --- | --- |
| **Contracts from traffic** | The OpenAPI document of a service nobody documented |
| **Contract vs traffic** | The gaps between a contract and its service, and a minimal update |
| **Workflows** | The Arazzo document of a journey found in the calls |
| **Examples** | Requests and responses for Microcks, from contracts, scenarios and traffic |
| **Audit** | Explained findings on a contract, and a correction |
| **Portal** | A page per API, for developers and for agents |
| **Clients** | Typed code for an API, generated from its contract |

## Who uses it

| Role | What changes |
| --- | --- |
| **API owners** | See where a contract and the real service disagree, and settle who is right |
| **Developers** | Start against a realistic mock, without writing an example |
| **Testers and analysts** | Turn existing Gherkin scenarios into examples, with their own business values |

## What it is not

- **Not a replacement for Microcks.** API Foundry prepares the data. Microcks serves the mocks and tests the services.
- **Not an AI that writes your contracts.** Versioned algorithms make the proposals. AI is optional, and off by default.
- **Not a production tool.** It observes test environments only.

## Next steps

- [Quickstart](../tutorials/quickstart.md): run it on your laptop.
- [Main concepts](main-concepts.md): learn the words the other pages use.
