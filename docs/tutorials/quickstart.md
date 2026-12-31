---
title: "Quickstart"
description: "Run API Foundry on your laptop, sign in and audit a first contract."
sidebar_position: 1
---

# Quickstart

Run API Foundry on your laptop and audit a first contract.

![From the catalogue to the findings of a first audit](../../static/img/en/quickstart.gif)

You need **Docker** running, **Git**, **curl** and **jq**. The sample comes with contracts, users and a mock server, so there
is nothing to configure.

## 1. Start the sample

Clone the repository, then start API Foundry with Keycloak and Microcks:

```sh
git clone https://github.com/SebastienDegodez/api-foundry.git
cd api-foundry
docker compose -p foundry-sample -f samples/docker-compose/compose.yaml up -d --build --wait
```

The first build takes a few minutes. The command returns when everything answers.

## 2. Sign in

Open http://localhost:8084 and sign in as `karim`, password `karim-password`. You land on the **Catalogue**, the
APIs of the whole company.

The menu on the left is the work of his team, `claims-team`:

| Entry | What you do there |
| --- | --- |
| **Overview** | Read what waits for the team |
| **Quality** | Audit the contracts, compare them with the traffic, read every finding |
| **Examples** | Generate examples, then review them |
| **Workflows** | Build Arazzo workflows |
| **Settings** | Connect sources, share the team's values, rules and rights |

At the top, choose your team, go back to the **Catalogue** or **Connect an agent**. The language is under your initials.

## 3. Audit a contract

The sample imported a few contracts into Microcks. Open **Quality** and click **Run audit**. The findings of Claims API, one
of the contracts of the team, open beside the list.

![The Quality screen: Claims API has fifteen warnings, three about its design and twelve for the agents](../../static/img/en/start-audit.png)

Claims API has no error and fifteen warnings, sorted by type:

- **Design**: closing a claim does not declare its 400 nor its 404, and no operation has an example;
- **Agents**: what an AI agent would miss, such as the description of the fields.

Click a finding: it says why it matters and names its rule. Click a type above the list to read only that one. Nothing was
changed.

## 4. Stop the sample

Keep it running for the next tutorials. To stop it and forget its data:

```sh
docker compose -p foundry-sample -f samples/docker-compose/compose.yaml --profile demo --profile insurance down -v
```

## Next steps

- [A contract from the traffic](discover-your-apis/contract-from-traffic.md): document a service that has no contract.
- [Examples from a feature](build-examples/examples-from-a-feature.md): give Claims API the examples it lacks.
- [Read an API and try it](document-your-apis/read-and-try.md): find an API in the portal and call its mock.
- [Find the security risks of a contract](check-your-contracts/find-security-risks.md): audit a contract with ten security
  problems.
- [Main concepts](../overview/main-concepts.md): put words on what you saw.
