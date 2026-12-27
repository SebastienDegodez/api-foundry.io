---
title: "Contract points"
description: "The grid of the points of a contract: each criterion with its points, its reason, its proof and its check."
sidebar_position: 5
---

# Contract points

The grid that scores every OpenAPI contract of the catalogue, for the agents and for the humans. It is the same for every API,
and no setting changes it.

A contract can earn up to 140 points for the agents and 110 for the humans. A criterion with nothing to judge leaves the
total: a read-only API is not asked for idempotency.

## Status

| Share of the points | Agents | Humans |
| --- | --- | --- |
| 90% and more | Agentic native | Exemplary |
| 75 to 89% | Ready | Ready |
| 60 to 74% | Almost ready | Almost ready |
| 40 to 59% | Basic | Basic |
| Under 40% | Not ready | Not ready |

A limit keeps the status lower, whatever the points. The page names each one that applies:

| Limit | Best status left | For |
| --- | --- | --- |
| A reference of the contract leads to nothing | Not ready | both |
| A server is in clear `http`, `localhost` aside | Basic | both |
| A creation has no idempotency key | Ready | agents |
| Less than half of the points of « Stable errors » | Ready | agents |
| An operation is not described | Ready | humans |
| Less than half of the contents have an example | Ready | humans |

## Criteria

### Understand

| Criterion | Agents | Humans | Why | Proof |
| --- | --- | --- | --- | --- |
| Permitted values stated | 15 | not counted | A rule written in prose alone goes unseen, and the result is wrong without an error | [Probe of 27 providers](https://arxiv.org/pdf/2609.00035) |
| Fields and parameters described | 15 | 15 | The value of a field is chosen from its description | [Improved descriptions](https://arxiv.org/pdf/2602.14878), [study at Microsoft](https://www.microsoft.com/en-us/research/?p=354776) |
| Operations described | 10 | 15 | This text decides which operation is called | [Rewritten descriptions](https://arxiv.org/html/2602.20426), [study at Microsoft](https://www.microsoft.com/en-us/research/?p=354776) |
| Examples that match the contract | 10 | 20 | An example shows the exact shape of a call | [Added examples](https://arxiv.org/html/2503.14432v2), [study at Microsoft](https://www.microsoft.com/en-us/research/?p=354776); [another study](https://arxiv.org/pdf/2602.14878) sees no loss for agents without them |
| Operations with a unique identifier | 5 | not counted | It often becomes the name of the tool of the agent | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operation-object) |
| API presented | not counted | 10 | One knows what the API is for before reading it | [Study at Microsoft](https://www.microsoft.com/en-us/research/?p=354776) |

### Call without surprise

| Criterion | Agents | Humans | Why | Proof |
| --- | --- | --- | --- | --- |
| Success response described | 10 | 10 | One knows what comes back without calling | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#responses-object) |
| Complete server address | 5 | not counted | A relative or absent address makes the call impossible | [Study of 80 contracts](https://arxiv.org/html/2507.16044v4) |
| HTTP methods used as defined | 5 | 5 | A body on a GET may be ignored | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.1), [105 participants](https://link.springer.com/10.1007/s10664-023-10367-y) |
| Paths without a verb | not counted | 10 | The path names the resource, the method the action | [105 participants](https://link.springer.com/10.1007/s10664-023-10367-y) |

### Recover after an error

| Criterion | Agents | Humans | Why | Proof |
| --- | --- | --- | --- | --- |
| Expected errors declared | 10 | 10 | Otherwise the failure is found in production | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#responses-object) |
| Stable errors | 10 | not counted | The cause is read in a fixed field, and the call corrected | [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457), [structured errors](https://arxiv.org/html/2606.05037v1) |
| Idempotency | 5 | not counted | An agent tries again; without a key it may pay twice | [RFC 9110, § 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) |
| Call limit announced | 5 | not counted | The agent knows that it must slow down | [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585) |
| Long work that can be followed | 5 | not counted | A `202` does not say whether the work succeeded | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.3) |

### Act safely

| Criterion | Agents | Humans | Why | Proof |
| --- | --- | --- | --- | --- |
| Authentication declared | 10 | 10 | Nobody guesses which token to send | [Study of 80 contracts](https://arxiv.org/html/2507.16044v4), [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#security-requirement-object) |
| Safe authentication | 5 | not counted | A secret in an address ends in the logs | [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) |
| A precise right for each operation | 5 | not counted | A token holds the least it needs | [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) |
| Encrypted connection | 5 | not counted | The token travels with each call | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-4.2.2), [OWASP](https://api-security.owasp.org/editions/2023/en/0x11-t10/) |

### Follow the changes

| Criterion | Agents | Humans | Why | Proof |
| --- | --- | --- | --- | --- |
| End of life announced | 5 | 5 | One leaves the old version before it stops | [RFC 9745](https://www.rfc-editor.org/rfc/rfc9745), [deprecated functions](https://arxiv.org/html/2406.09834v3) |

## How each criterion is checked

The points follow the share that passes, rounded down: 7 operations out of 10 give 7 points out of 10.

| Criterion | What is counted |
| --- | --- |
| Permitted values stated | Fields and parameters with a precise schema: `enum`, `const`, `format`, `pattern`, `maxLength`, a number, a boolean, an object with its properties, a list of these. A JSON content without schema counts as one field more, not precise |
| Fields and parameters described | Fields and parameters with a description, their own or that of their schema |
| Operations described | Operations whose `summary`, or `description` when they have none, is no other operation's, whatever its case and punctuation |
| Examples that match the contract | Contents of the requests and responses with an example, all accepted by the schema |
| Operations with a unique identifier | Operations with an `operationId` that no other has |
| API presented | `info.description` is there |
| Success response described | Operations with a `2xx` response whose JSON contents have a schema; a `200` of a GET must have a content |
| Complete server address | Servers whose `url` starts with `http://` or `https://`, their variables having a default value |
| HTTP methods used as defined | Operations other than a GET, a HEAD or a DELETE with a request body |
| Paths without a verb | Operations whose path has no segment starting with the word `get`, `create`, `update` or `delete` |
| Expected errors declared | Operations that declare each error expected of them: `400` for a body with constraints, `401` when secured, `403` when a right is named, `404` when the path has a parameter; a range such as `4XX` counts |
| Stable errors | All the points for errors in `application/problem+json`, half for one shared schema |
| Idempotency | POST answering `201` or `202` with a parameter whose name contains `idempoten` |
| Call limit announced | POST, PUT, PATCH and DELETE that declare `429` or `4XX` |
| Long work that can be followed | `202` responses with a `Location` header or an OpenAPI link |
| Authentication declared | Operations with a `security` that names declared schemes, or `security: []` for a public one |
| Safe authentication | Security schemes without `password` nor `implicit` flow, and without a key in the query |
| A precise right for each operation | Operations under OAuth 2.0 or OpenID Connect that name a scope |
| Encrypted connection | Complete addresses in `https`, or on the machine itself (`localhost`, `127.0.0.1`) |
| End of life announced | Deprecated operations with a `Deprecation` or `Sunset` header on a response |

- A field counts once, where it is declared, however many operations use it.
- The page scores the most recent version that Microcks serves.
- The callbacks, the webhooks and the fields of the response headers are not read.

## Bonuses

Each one gives 2 points. Its absence costs nothing, and the total never goes beyond the points a contract can earn.

| Bonus | For | Given when | Proof |
| --- | --- | --- | --- |
| Lists given in pages | Agents | every GET that answers a list takes a page, a limit or a cursor | [AIP-158](https://google.aip.dev/158) |
| Dry run of a change | Agents | a write takes `dryRun` or `validateOnly` | [AIP-163](https://google.aip.dev/163) |
| Acting for a person | Agents | a scheme has the authorization code flow | [RFC 6749](https://www.rfc-editor.org/rfc/rfc6749) |
| Protection against overwriting | Agents | a response has `ETag` and a write takes `If-Match` | [RFC 9110, § 13](https://www.rfc-editor.org/rfc/rfc9110.html#section-13) |
| Delay before trying again | Agents | a response has `Retry-After` | [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585) |
| Events sent | Agents | the contract has webhooks or callbacks | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.1.md) |
| Links between operations | Agents | a response has an OpenAPI link | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#link-object) |
| Pace of the calls | Agents | a response has a `RateLimit` header | [IETF draft](https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/) |
| Contact | Humans | `info.contact` has an address or a link | practice |
| Consistent names | Humans | fields and parameters join their words one way | practice |
| Operations in groups | Humans | every operation has a tag | practice |
| Servers described | Humans | every server has a description | practice |
| Authentication explained | Humans | every security scheme has a description | practice |
| Link to a guide | Humans | the document has `externalDocs` | practice |
| Licence or terms of use | Humans | `info` has a licence or terms of use | practice |

## What Foundry and Microcks add

A total of its own, under the points: **With Foundry and Microcks**. It is the same for the agents and for the humans, and it
changes neither the points of the contract nor the status.

| Need | Points | What is counted |
| --- | --- | --- |
| A mock answers for each operation | 10 | Operations with at least one example in Microcks |
| Examples reviewed by a person for each operation | 10 | Operations with an example that a person reviewed, delivered by a merged pull request and imported in Microcks. One accepted automatically is not reviewed |
| Contract compared with observed traffic | 10 | All or nothing: every divergence is accepted, or corrected and no longer seen in the recent calls |
| Changes since the previous version told | 5 | All or nothing: API Foundry compared the version with the one before |
| Owner team known | 5 | A team owns the API |
| Typed client | 5 | An SDK repository is linked to the API |

An API can gain 45 points there, or 40 without a previous version. The card of the catalogue shows the total too.

## Who reads what

| Reader | What they read |
| --- | --- |
| The owner team, and its agents | Both totals, the points of each family and of each criterion, what to correct, why the points moved, and what each need adds |
| Anyone else in the company, and their agents | Both totals with their status, the points of each family, when and why they moved, and the total of what Foundry and Microcks add, with when it moved |
| A partner company, a visitor who is not signed in | Nothing |

An API without owner team shows no points. Neither does an API of events, GraphQL or gRPC.

## See also

- [Earn the points of a contract](../tutorials/check-your-contracts/earn-contract-points.md): take a contract from 56% to 100%
  on the sample.
- [What the points of a contract judge](../explanations/what-the-points-judge.md): understand when a status rises or falls.
- [Audit rules](audit-rules.md): look up the rules your team can choose.
