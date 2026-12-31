---
title: "Find the security risks of a contract"
description: "Audit a weak contract, read one finding for each category of the OWASP API Security Top 10, then correct them."
sidebar_position: 1
---

# Find the security risks of a contract

See the security risks a contract reveals before anyone writes the code behind it.

You audit a first draft of Order API that holds ten problems, one for each category of the
[OWASP API Security Top 10](https://owasp.org/API-Security/editions/2023/en/0x11-t10/). Then you audit its corrected version.

![Audit Order API 0.9, read its ten security findings, then audit version 1.0, which has none](../../../static/img/en/security-risks.gif)

> **Before you start**
>
> - The sample runs: [Quickstart](../quickstart.md).

## 1. Import the weak contract

Download the draft, then give it to Microcks:

```sh
curl -fsSLO https://raw.githubusercontent.com/SebastienDegodez/api-foundry.io/main/static/samples/order-api-0.9.yaml
curl -F "file=@order-api-0.9.yaml" "http://localhost:8585/api/artifact/upload?mainArtifact=true"
```

Microcks answers with the name of the API:

```text
Order API:0.9
```

## 2. Run the audit

1. Open http://localhost:8084. Sign out if you are still `karim`, then sign in as `nadia`, password `nadia-password`.
2. Open **Quality** and click **Run audit**.
3. Click the type **Security**, then **Order API 0.9** in the list.

The ruleset is `payments-team v3`: this team turned the security rules on. The draft has two errors and eight
warnings.

![The ten findings of Order API 0.9, from API1:2023 to API10:2023, each with its place, its level and its reason](../../../static/img/en/security-findings.png)

## 3. Read the findings

Each finding names its OWASP category and the place in the contract. Click it to read the reason. Here is what the draft lets happen:

| Category | In the draft | What can go wrong |
| --- | --- | --- |
| API1 | `orderId` is an integer | A caller reads order 1042, then tries 1043 |
| API2 | `GET /orders/{orderId}` has no security scheme | Anyone reads an order |
| API3 | The refund accepts any extra property | A caller adds a field nobody reviewed |
| API4 | `reason` has no maximum length | One call sends megabytes of text |
| API5 | The refund declares no 403 | Nobody knows how it refuses a caller without the right |
| API6 | The refund declares no 429 | A script asks for refunds in a loop |
| API7 | The refund takes a `callbackUrl` | The server is made to call an address inside your network |
| API8 | The production server is in `http://` | Tokens travel in clear |
| API9 | A second server has no description | An old version stays online, forgotten |
| API10 | A `$ref` is read over `http://` | Someone on the way changes the schema |

## 4. Correct the contract

These ten corrections are choices of design, so API Foundry leaves them to you. The corrected version makes them all:

| Category | In version 1.0 |
| --- | --- |
| API1 | `orderId` is a UUID |
| API2 | `security` covers the whole contract |
| API3 | `additionalProperties: false` |
| API4 | `maxLength: 200` |
| API5, API6 | The responses 403 and 429 are declared |
| API7 | The caller names a subscriber registered beforehand, in place of an address |
| API8, API9 | Every server is in `https://` and says which environment it is |
| API10 | The schema is in the contract |

Import it:

```sh
curl -fsSLO https://raw.githubusercontent.com/SebastienDegodez/api-foundry.io/main/static/samples/order-api-1.0.yaml
curl -F "file=@order-api-1.0.yaml" "http://localhost:8585/api/artifact/upload?mainArtifact=true"
```

Click **Run audit** again, then the type **All** and **Order API 1.0** in the list. No finding is left.

![Order API 0.9 has two errors and eight warnings, Order API 1.0 has none](../../../static/img/en/security-corrected.png)

## What the audit does not see

The audit reads the contract. It never calls the API. A contract without finding can still have an unsafe service behind
it: declaring a 403 does not prove that the code checks who owns the order. Keep your security tests.

## Next steps

- [Choose the audit rules of your team](../../guides/team/choose-audit-rules.md): turn the security rules on for your own
  contracts.
- [Audit rules](../../references/audit-rules.md): look up what each rule finds, and what it leaves out.
- [Audit a contract in a pipeline](../../guides/automation/audit-a-contract.md): stop a contract with errors before it is
  merged.
