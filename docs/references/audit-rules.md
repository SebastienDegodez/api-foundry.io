---
title: "Audit rules"
description: "The rules of the contract audit, their default level and the file that changes them."
sidebar_position: 3
---

# Audit rules

The audit reads a contract and never changes it. The same contract and the same ruleset give the same findings. Why
the rules only signal: [Why a person always decides](../explanations/why-a-person-decides.md).

## Built-in rules

Always on. Together they are the ruleset `foundry v1`.

| Rule | Level | Finds |
| --- | --- | --- |
| `audit.references` | error | A `$ref` to something the document does not declare |
| `audit.error-responses` | error | An operation without any 4xx response |
| `audit.expected-errors` | warning | A 400, 401, 403 or 404 the operation should declare, given its body, its security or its path |
| `audit.examples` | warning | Operations whose responses have no example |
| `audit.naming` | warning | The same words spelt differently, such as `orderId` and `order_id` |

## Security rules

Inspired by the OWASP API Security Top 10. Off until the team turns on the set `security`.

| Rule | Category | Level | Finds |
| --- | --- | --- | --- |
| `security.object-identifiers` | API1:2023 | warning | A numeric identifier in the path |
| `security.authentication` | API2:2023 | error | An operation no security scheme covers; `security: []` declares it public |
| `security.open-schemas` | API3:2023 | warning | A schema open to any property |
| `security.unbounded-inputs` | API4:2023 | warning | Strings and arrays without limit in a request |
| `security.forbidden-responses` | API5:2023 | warning | A secured operation without 403 |
| `security.rate-limits` | API6:2023 | warning | An operation that changes state without 429 |
| `security.url-inputs` | API7:2023 | warning | A request field that takes a URL |
| `security.transport` | API8:2023 | error | A server over plain HTTP, the local machine aside |
| `security.server-inventory` | API9:2023 | warning | A server without description |
| `security.remote-references` | API10:2023 | warning | A `$ref` fetched over plain HTTP |

Each finding names its category and its place in the contract:

![Ten findings on one contract, one for each category from API1:2023 to API10:2023](../../static/img/en/security-findings.png)

What these rules leave out:

| Limit | Consequence |
| --- | --- |
| They read the contract and never call the API | A declared 403 does not prove that the code refuses anyone |
| `unbounded-inputs` and `url-inputs` follow a `$ref` inside the document only | They miss a request body described in another file |
| `unbounded-inputs` and `url-inputs` skip a `readOnly: true` property and what it holds | They do not check that the server ignores one a caller sends anyway |
| `url-inputs` reads names: `url`, `uri`, `callback`, `webhook` or `redirect` as the last word | It misses an address called `target` |
| No security finding is corrected for you | You change the contract, then run the audit again |

## `.foundry/rules/audit.yaml`

```yaml
version: 3
sets:
  - security
levels:
  audit.error-responses: warning
  audit.naming: disabled
```

| Key | Values | Default |
| --- | --- | --- |
| `version` | A whole number from `1`; the ruleset is named `<team space> v<version>` | `1` |
| `sets` | `security` | none |
| `levels.<rule>` | `error`, `warning`, `disabled` | the level above |

An unknown name is refused, never ignored. The **Quality** screen applies this file, and so does `foundry audit` with
`--team-space`.

## See also

- [Find the security risks of a contract](../tutorials/check-your-contracts/find-security-risks.md): correct the ten findings
  on the sample.
- [Audit a contract in a pipeline](../guides/automation/audit-a-contract.md): fail a build on an error.
- [Command line](cli.md): look up the options of `foundry audit`.
