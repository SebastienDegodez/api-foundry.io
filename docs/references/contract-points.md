---
title: "Contract points"
description: "The grid of the points of a contract: each criterion with its points, its reason, its proof and its check."
sidebar_position: 5
---

# Contract points

The grid that scores every OpenAPI and AsyncAPI contract of the catalogue, for the agents and for the humans. It is the same for every API,
and no setting changes it.

An OpenAPI contract can earn up to 195 points for the agents and 141 for the humans; [events](#events) have their own
criteria. A criterion with nothing to judge leaves the
total: a read-only API is not asked for idempotency.

## Status

For the agents, the status says what an agent can do with the API:

| Share of the points | Agents | What it means |
| --- | --- | --- |
| 90% and more | Agent-native | The agent uses it alone, without risk |
| 75 to 89% | Agent-ready | The agent uses it, with a few gaps |
| 40 to 74% | Machine-readable | The agent reads it, but may be wrong |
| Under 40% | Human-only | A person is needed to understand it |

For the humans, it says how ready the contract is:

| Share of the points | Humans |
| --- | --- |
| 90% and more | Exemplary |
| 75 to 89% | Ready |
| 60 to 74% | Almost ready |
| 40 to 59% | Basic |
| Under 40% | Not ready |

A limit keeps the status lower, whatever the points. The page names each one that applies:

| Limit | Best status left | For |
| --- | --- | --- |
| A reference of the contract leads to nothing | Human-only for the agents, Not ready for the humans | both |
| A server is in clear `http`, `localhost` aside | Machine-readable for the agents, Basic for the humans | both |
| A creation has no idempotency key | Agent-ready | agents |
| Less than half of the points of « Stable errors » | Agent-ready | agents |
| An operation is not described | Ready | humans |
| Less than half of the contents have an example | Ready | humans |

## Criteria

A criterion that a standard or a measure proves is worth 5 points or more. One that rests on a practice or a draft is worth 2.

Each proof is quoted, with its full reference, in [Proofs of the contract points](contract-points-proofs.md).

### Understand

| Criterion | Agents | Humans | Why | Proof |
| --- | --- | --- | --- | --- |
| Permitted values stated | 15 | not counted | A rule written in prose alone goes unseen, and the result is wrong without an error | [Probe of 27 providers](contract-points-proofs.md#silent-failure) |
| Fields and parameters described | 15 | 15 | The value of a field is chosen from its description | [Improved descriptions](contract-points-proofs.md#improved-descriptions), [study at Microsoft](contract-points-proofs.md#learning-obstacles) |
| Operations described | 10 | 15 | This text decides which operation is called | [Rewritten descriptions](contract-points-proofs.md#rewritten-descriptions), [study at Microsoft](contract-points-proofs.md#learning-obstacles) |
| Examples that match the contract | 10 | 20 | An example shows the exact shape of a call | [Added examples](contract-points-proofs.md#added-examples), [study at Microsoft](contract-points-proofs.md#learning-obstacles); [another study](contract-points-proofs.md#improved-descriptions) sees no loss for agents without them |
| Operations with a unique identifier | 5 | not counted | It often becomes the name of the tool of the agent | [OpenAPI](contract-points-proofs.md#openapi) |
| API presented | not counted | 10 | One knows what the API is for before reading it | [Study at Microsoft](contract-points-proofs.md#learning-obstacles) |
| Summary and description | 5 | 5 | The summary helps to choose the operation, the description helps to call it well | [OpenAPI](contract-points-proofs.md#openapi), [Rewritten descriptions](contract-points-proofs.md#rewritten-descriptions) |
| OpenAPI 3.1 or later | 5 | not counted | Since 3.1, the schemas are those of JSON Schema, which the tools of agents read as they are | [OpenAPI 3.1](contract-points-proofs.md#openapi) |
| Dates with their format | 5 | 5 | Without a format, 03/04 is a day in March for some and in April for others | [RFC 3339](contract-points-proofs.md#rfc-3339), [OpenAPI, data types](contract-points-proofs.md#openapi) |
| Consistent names | not counted | 2 | A name can be guessed from the others | practice |
| Operations in groups | not counted | 2 | The operation you look for is found sooner | practice |
| Link to a guide | not counted | 2 | The guide explains what the contract cannot say | practice |

### Call without surprise

| Criterion | Agents | Humans | Why | Proof |
| --- | --- | --- | --- | --- |
| Success response described | 10 | 10 | One knows what comes back without calling | [OpenAPI](contract-points-proofs.md#openapi) |
| Complete server address | 5 | not counted | A relative or absent address makes the call impossible | [Study of 80 contracts](contract-points-proofs.md#eighty-contracts) |
| HTTP methods used as defined | 5 | 5 | A body on a GET may be ignored | [RFC 9110](contract-points-proofs.md#rfc-9110), [105 participants](contract-points-proofs.md#rest-rules) |
| Paths without a verb | not counted | 10 | The path names the resource, the method the action | [105 participants](contract-points-proofs.md#rest-rules) |
| Links between operations | 5 | not counted | The response shows the next call | [OpenAPI, Link](contract-points-proofs.md#openapi) |
| Lists given in pages | 2 | not counted | A long list is read piece by piece | [AIP-158](contract-points-proofs.md#aip-158) |
| One way to page | 2 | 2 | What you learn on one list works on all the others | [AIP-158](contract-points-proofs.md#aip-158) |
| Servers described | not counted | 2 | You know which server is for trials and which is the real one | practice |

### Recover after an error

| Criterion | Agents | Humans | Why | Proof |
| --- | --- | --- | --- | --- |
| Expected errors declared | 10 | 10 | Otherwise the failure is found in production | [OpenAPI](contract-points-proofs.md#openapi) |
| Stable errors | 10 | not counted | The cause is read in a fixed field, and the call corrected | [RFC 9457](contract-points-proofs.md#rfc-9457), [structured errors](contract-points-proofs.md#structured-errors) |
| Idempotency | 5 | not counted | An agent tries again; without a key it may pay twice | [RFC 9110, § 9.2.2](contract-points-proofs.md#rfc-9110) |
| Call limit announced | 5 | not counted | The agent knows that it must slow down | [RFC 6585](contract-points-proofs.md#rfc-6585) |
| Long work that can be followed | 5 | not counted | A `202` does not say whether the work succeeded | [RFC 9110](contract-points-proofs.md#rfc-9110) |
| Duplicates handled on creation | 5 | 5 | After a doubt, the agent knows whether the resource already exists instead of creating it again | [RFC 9110, § 15.5.10](contract-points-proofs.md#rfc-9110) |
| Delay before trying again | 5 | not counted | The agent knows how long to wait | [RFC 9110, § 10.2.3](contract-points-proofs.md#rfc-9110), [RFC 6585](contract-points-proofs.md#rfc-6585) |
| Pace of the calls | 2 | not counted | The agent sets its pace before being refused | [IETF draft](contract-points-proofs.md#ratelimit-draft) |

### Act safely

| Criterion | Agents | Humans | Why | Proof |
| --- | --- | --- | --- | --- |
| Authentication declared | 10 | 10 | Nobody guesses which token to send | [Study of 80 contracts](contract-points-proofs.md#eighty-contracts), [OpenAPI](contract-points-proofs.md#openapi) |
| Safe authentication | 5 | not counted | A secret in an address ends in the logs | [RFC 9700](contract-points-proofs.md#rfc-9700) |
| A precise right for each operation | 5 | not counted | A token holds the least it needs | [RFC 9700](contract-points-proofs.md#rfc-9700) |
| Encrypted connection | 5 | not counted | The token travels with each call | [RFC 9110](contract-points-proofs.md#rfc-9110), [OWASP](contract-points-proofs.md#owasp) |
| Acting for a person | 5 | not counted | The agent acts with the rights of the person, not with its own | [RFC 6749, § 4.1](contract-points-proofs.md#rfc-6749) |
| Protection against overwriting | 5 | not counted | Two changes at the same time do not erase each other | [RFC 9110, § 13](contract-points-proofs.md#rfc-9110) |
| Dry run of a change | 2 | not counted | The agent checks a change before making it | [AIP-163](contract-points-proofs.md#aip-163) |
| Actions that can be undone | 2 | not counted | A mistake of an agent can be put right | practice |
| Authentication explained | not counted | 2 | You know how to get access | practice |

### Follow the changes

| Criterion | Agents | Humans | Why | Proof |
| --- | --- | --- | --- | --- |
| End of life announced | 5 | 5 | One leaves the old version before it stops | [RFC 9745](contract-points-proofs.md#rfc-9745), [deprecated functions](contract-points-proofs.md#deprecated-functions) |
| Events sent | 5 | not counted | You are told, without asking the API again and again | [OpenAPI, webhooks](contract-points-proofs.md#openapi) |
| Contact | not counted | 2 | You know whom to ask | practice |
| Licence or terms of use | not counted | 2 | You know what you may do with the API | practice |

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
| Summary and description | Operations with a `summary` and a `description` that differ |
| OpenAPI 3.1 or later | The version in `openapi` is 3.1 or later |
| Dates with their format | Date fields and parameters written as a text, known by their format or their name such as `createdAt`, with a `format` or a `pattern` |
| Consistent names | All or nothing: the fields and the parameters join their words one way (`claimId`), headers and cookies aside |
| Operations in groups | Operations with a tag |
| Link to a guide | `externalDocs` has an address |
| Links between operations | A response has an OpenAPI link; asked when a POST answers `201` |
| Lists given in pages | GET that answer a list and take a page, a limit or a cursor |
| One way to page | All or nothing: every list is paged the same way, by a cursor, an offset or a page number; asked from two lists on |
| Servers described | Servers with a description |
| Duplicates handled on creation | POST answering `201` that declare `409` or `4XX` |
| Delay before trying again | Operations that declare `429` or `503`, each with `Retry-After` |
| Pace of the calls | A response has a `RateLimit` or a `RateLimit-Policy` header; asked when a `429` is declared |
| Acting for a person | A scheme has the authorization code flow; asked when there is an OAuth 2.0 scheme |
| Protection against overwriting | A response has `ETag` and a write takes `If-Match`; asked when there is a PUT or a PATCH |
| Dry run of a change | A write takes `dryRun` or `validateOnly` |
| Actions that can be undone | POST answering `201` whose resource has a DELETE, or an operation right below it such as `cancel`, `refund` or `undo` |
| Authentication explained | Security schemes with a description |
| Events sent | The contract has webhooks or callbacks; asked when a `202` is declared |
| Contact | `info.contact` has an address or a link; a name alone does not count |
| Licence or terms of use | `info` has a licence or terms of use |

- A field counts once, where it is declared, however many operations use it.
- The page scores the most recent version that Microcks serves.
- The callbacks, the webhooks and the fields of the response headers are not read.

## Events

A contract in AsyncAPI has a grid of its own: it has neither the errors nor the pages of an API one calls. It can earn up to
97 points for the agents and 79 for the humans, with the same statuses. No study on contracts of events was found: nearly
every criterion rests on the specification.

| Criterion | Agents | Humans | Why | Proof |
| --- | --- | --- | --- | --- |
| AsyncAPI 3 | 5 | 5 | It says plainly who sends and who receives: before, each tool guessed it from the side it read the contract | [AsyncAPI, operation](contract-points-proofs.md#asyncapi) |
| Channels described | 5 | 10 | You know which channel to listen to without asking the team | [AsyncAPI, channel](contract-points-proofs.md#asyncapi) |
| Messages explained | 10 | 10 | You choose the right message among those that look alike | [AsyncAPI, message](contract-points-proofs.md#asyncapi) |
| Contents defined | 10 | 10 | Without a schema, the content is discovered on the first message received | [AsyncAPI, payload](contract-points-proofs.md#asyncapi) |
| Fields described | 15 | 10 | The value of a field is understood from its description | [Improved descriptions](contract-points-proofs.md#improved-descriptions), measured on tools of agents, not on events |
| Examples that match | 5 | 10 | An example shows the exact shape of a message without waiting for a real one | [Added examples](contract-points-proofs.md#added-examples), measured on calls, not on events |
| Operations explained | 10 | 5 | You know whether the application sends or receives, and what for | [AsyncAPI, operation](contract-points-proofs.md#asyncapi) |
| Complete server | 5 | 5 | Without an address or a protocol, nothing can connect | [AsyncAPI, server](contract-points-proofs.md#asyncapi) |
| Format of the content | 5 | not counted | The content is read with the right format instead of being guessed | [AsyncAPI, default content type](contract-points-proofs.md#asyncapi) |
| Settings of the protocol | 2 | not counted | A key or a queue left out changes the order or the delivery of the messages | [AsyncAPI, bindings](contract-points-proofs.md#asyncapi) |
| Messages that can be followed | 5 | not counted | The answer to a message is found, and a failure is traced from one end to the other | [AsyncAPI, correlation](contract-points-proofs.md#asyncapi) |
| Duplicates recognised | 5 | not counted | A broker may deliver the same message twice: its identifier avoids handling it twice | [CloudEvents](contract-points-proofs.md#cloudevents) |
| Access declared | 10 | 10 | Nobody guesses which account to use | [AsyncAPI, security](contract-points-proofs.md#asyncapi) |
| Encrypted connection | 5 | not counted | The account and the messages cross the network: without encryption, they can be read | [AsyncAPI, protocol](contract-points-proofs.md#asyncapi) |
| Contact | not counted | 2 | You know whom to ask | practice |
| Licence or terms of use | not counted | 2 | You know what you may do with the events | practice |

| Criterion | What is counted |
| --- | --- |
| AsyncAPI 3 | The version in `asyncapi` is 3.0 or later; a contract in AsyncAPI 2 loses these points alone |
| Channels described | Channels with a description |
| Messages explained | Messages with a `name` or a `title`, and a `summary` or a `description` |
| Contents defined | Messages whose `payload` has a schema that says something |
| Fields described | Fields of the contents and of the headers with a description (`doc` in Avro) |
| Examples that match | Messages with an example, all accepted by the schema |
| Operations explained | Operations with a `summary` or a `description`, and an `action` in AsyncAPI 3 |
| Complete server | A server has a `host` (`url` in AsyncAPI 2) and a `protocol`, its variables having a default value |
| Format of the content | Messages with a `contentType`, or a `defaultContentType` for all |
| Settings of the protocol | A server, a channel, an operation or a message has `bindings` that set something |
| Messages that can be followed | Messages with a `correlationId` that says its `location` |
| Duplicates recognised | Messages with an identifier in their headers (`id`, `event-id`, `message-id`…), or in the format of CloudEvents |
| Access declared | Servers whose `security` names declared schemes, or `security: []` for an open one |
| Encrypted connection | Servers whose protocol is always encrypted (`kafka-secure`, `amqps`, `mqtts`…), or on the machine itself |
| Contact | `info.contact` has an address or a link |
| Licence or terms of use | `info` has a licence or terms of use |

| Limit | Best status left | For |
| --- | --- | --- |
| A reference of the contract leads to nothing | Human-only for the agents, Not ready for the humans | both |
| A server has a protocol that is not encrypted | Machine-readable for the agents, Basic for the humans | both |
| A message has no schema of its content | Agent-ready | agents |

What Foundry and Microcks add is not counted for an API of events.

## Too heavy for an agent

An agent reads all it receives, and fills in itself all it sends. The page warns the owner team when an OpenAPI contract asks too
much of it. The alert changes neither the points nor the status.

| Correction | Shown when | What to do | Proof |
| --- | --- | --- | --- |
| Lighten what is too large to send | A request body has more than 100 fields, or more than 5 levels of objects | Split the operation, or keep the useful fields only | [Azure OpenAI](contract-points-proofs.md#azure-openai), the limit of a real tool |
| Write the maximum of each list | Nothing says how many rows a page holds at most | `maxItems` on the list, or `maximum` on the parameter that gives the size of the page | [OWASP](contract-points-proofs.md#owasp) |
| Lower the maximum of the pages that are too long | A full page is over 10,000 tokens | A lower `maximum`, or fewer fields in each row | [Long responses](contract-points-proofs.md#long-responses) |

- The operations are listed from the heaviest, and each list comes with the maximum to write.
- The weight of a row comes from the example of the contract, or from its schema when it has none. A token counts for four
  characters.
- Only the lists that a GET answers are read, and the real size of the responses is not measured.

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

An API can gain 45 points there, or 40 without a previous version.

## Who reads what

| Reader | What they read |
| --- | --- |
| The owner team, and its agents | Both totals, the points of each family and of each criterion, what to correct, why the points moved, and what each need adds |
| Anyone else in the company, and their agents | Both totals with their status, the points of each family, when and why they moved, and the total of what Foundry and Microcks add, with when it moved |
| A partner company, a visitor who is not signed in | Nothing |

An API without owner team shows no points. Neither does a GraphQL or gRPC API.

## When the points are counted

| Moment | What happens |
| --- | --- |
| A new contract is in Microcks | The next pass of the catalogue sees it, ten minutes later at most by default, and scores it. Nobody has to open the page |
| The score fails | API Foundry tries again after 5, 10, 15 and 30 minutes. The page says that the points shown are those of the former contract |
| It fails five times | The page says so, and the owner team can click **Try again** |
| Before the import | `foundry score` and the tool `score_contract` score a file, and keep nothing |

## See also

- [Earn the points of a contract](../tutorials/check-your-contracts/earn-contract-points.md): take a contract from 46% to 92%
  on the sample.
- [What the points of a contract judge](../explanations/what-the-points-judge.md): understand when a status rises or falls.
- [Audit rules](audit-rules.md): look up the rules your team can choose.
