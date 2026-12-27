---
title: "Quickstart"
description: "Run API Foundry on your laptop, sign in and audit a first contract."
sidebar_position: 1
---

# Quickstart

Run API Foundry on your laptop and audit a first contract.

![From the overview to the findings of a first audit](../../static/img/en/quickstart.gif)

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

Open http://localhost:8084 and sign in as `karim`, password `karim-password`. You land on the **Overview** of his team,
`claims-team`.

The menu follows the work of a team:

| Group | What you do there |
| --- | --- |
| **Portal** | Browse the APIs of the company |
| **Build** | Generate examples, review them, build workflows |
| **Check** | Compare contracts with the traffic, audit them |
| **Configure** | Connect sources, share the team's values and settings |

## 3. Audit a contract

The sample imported a few contracts into Microcks. Open **Audit** and click **Run audit**. The findings of Claims API, one of
the two contracts of the team, open below the list.

![The Audit screen: Claims API has no error and three warnings](../../static/img/en/start-audit.png)

Claims API has no error and three warnings: closing a claim does not declare its 400 nor its 404, and no operation has an
example. Each finding says why it matters and names the rule that found it. Nothing was changed.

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
