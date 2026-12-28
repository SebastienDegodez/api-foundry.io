---
title: "Proofs of the contract points"
description: "Each source behind a criterion: its full reference, the passage that counts and its limits."
sidebar_position: 6
---

# Proofs of the contract points

Each criterion of the [contract points](contract-points.md) that is worth 5 points or more rests on a study or on a standard.
This page keeps its full reference and the passage that counts, so that the proof remains if a link breaks.

The passages are quoted word for word, in English. The sources were read on 27 December 2026.

## Studies

### Rules written in prose {#silent-failure}

Zongrong Li, Shengkun Ye, Feiyou Guo, Zuoyou Dang. *SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools*. arXiv:2609.00035v1, 29 August 2026. [Source](https://arxiv.org/pdf/2609.00035)

> silent failure occurs in 0 of 111 machinecheckable parameters and 44 of 61 prose-only ones

- **Found**: A rule written in prose alone was broken without any error 44 times out of 61, a rule of the schema never.
- **Limit**: 27 providers; not yet reviewed by other researchers.
- **Criteria**: Permitted values stated

### Improved descriptions {#improved-descriptions}

Mohammed Mehedi Hasan, Hao Li, Gopi Krishnan Rajbahadur, Bram Adams, Ahmed E. Hassan. *Model Context Protocol (MCP) Tool Descriptions Are Smelly!* arXiv:2602.14878v3, 31 May 2026. [Source](https://arxiv.org/pdf/2602.14878)

> improves task success rates by a median of 5.85 percentage points

- **Found**: Better descriptions make agents succeed more often.
- **Limit**: The agents also take 67.46% more steps. The same study finds no significant loss when the examples are removed. Measured on tools of agents, not on events.
- **Criteria**: Fields and parameters described, Fields described

### Rewritten descriptions {#rewritten-descriptions}

Ruocheng Guo, Kaiwen Dong, Xiang Gao, Kamalika Das. *Learning to Rewrite Tool Descriptions for Reliable LLM-Agent Tool Use*. arXiv:2602.20426v2, 29 April 2026. [Source](https://arxiv.org/html/2602.20426)

> On multi-step queries (G2+G3), Trace-Free+ achieves 44.6 QL, improving over D0 by 11.1 points.

- **Found**: With rewritten descriptions, the requests of several steps that succeed go from 33.5 to 44.6 out of 100.
- **Limit**: Descriptions rewritten by a trained model, not by a team.
- **Criteria**: Operations described, Summary and description

### Added examples {#added-examples}

Wei Fang, Yang Zhang, Kaizhi Qian, James Glass, Yada Zhu. *Play2Prompt: Zero-shot Tool Instruction Optimization for LLM Agents via Tool Play*. arXiv:2503.14432v2, 12 June 2025. [Source](https://arxiv.org/html/2503.14432v2)

> combining both consistently achieves the best results

- **Found**: Table 3, first benchmark, examples alone: 85.9 to 90.8, 90.8 to 92.7 and 87.0 to 91.9 on three models, so 1.9 to 4.9 points more.
- **Limit**: "Both" are the descriptions and the examples. Results are shared: [improved descriptions](#improved-descriptions) sees no loss without examples. Not measured on events.
- **Criteria**: Examples that match the contract, Examples that match

### Study of 80 contracts {#eighty-contracts}

Meriem Mastouri, Emna Ksontini, Amine Barrak, Wael Kessentini. *From REST to MCP: An Empirical Study of API Wrapping and Automated Server Generation for LLM Agents*. arXiv:2507.16044v4, 6 April 2026. [Source](https://arxiv.org/html/2507.16044v4)

> (A) Incorrect or missing security schemes […] (B) Malformed or relative base URLs

- **Found**: These are two of the causes of failure found when contracts become tools for agents.
- **Limit**: We did not find the share of each cause.
- **Criteria**: Complete server address, Authentication declared

### Structured errors {#structured-errors}

Arquimedes Canedo, Grama Chethan. *Self-Reflective APIs: Structure Beats Verbosity for AI Agent Recovery*. arXiv:2606.05037v1, June 2026. [Source](https://arxiv.org/html/2606.05037v1)

> The Verbose-vs-Reflective gap is wide on Anthropic (+36.7 to +40.0pp) and narrow on gpt-4o-mini (+13.3pp)

- **Found**: Table 2: with structured errors, success goes from 60.0 to 96.7% on one model and from 46.7 to 86.7% on another.
- **Limit**: Much weaker on the third model. The format is close to the one of RFC 9457, not the same.
- **Criteria**: Stable errors

### Deprecated functions {#deprecated-functions}

Chong Wang, Kaifeng Huang, Jian Zhang, Yebo Feng, Lyuye Zhang, Yang Liu, Xin Peng. *LLMs Meet Library Evolution: Evaluating Deprecated API Usage in LLM-based Code Completion*. arXiv:2406.09834v3, 13 February 2025. [Source](https://arxiv.org/html/2406.09834v3)

> ranges from 25% to 38%

- **Found**: This is the share of deprecated functions among those that code assistants suggest.
- **Limit**: Measured on functions of libraries, not on calls of an API. The table of the study stops at 37.4%.
- **Criteria**: End of life announced

### Learning by trial {#learning-by-trial}

Boshi Wang, Hao Fang, Jason Eisner, Benjamin Van Durme, Yu Su. *LLMs in the Imaginarium: Tool Learning through Simulated Trial and Error*. arXiv:2403.04746v1, March 2024. [Source](https://arxiv.org/html/2403.04746v1)

> exploration without execution feedback could give a notable amount of ill-formed examples

- **Found**: Table 2: without the answer of the API, correct calls fall from 73.3 to 50.5%.
- **Limit**: The API answered for real in the study; the effect of a mock is not measured.
- **Criteria**: A mock answers for each operation

### Study at Microsoft {#learning-obstacles}

Martin P. Robillard, Robert DeLine. *A field study of API learning obstacles*. Empirical Software Engineering 16, pages 703-732, 2011. DOI 10.1007/s10664-010-9150-8. [Source](https://www.microsoft.com/en-us/research/publication/field-study-api-learning-obstacles/)

> documentation of intent; code examples; matching APIs with scenarios; penetrability of the API; and format and presentation

- **Found**: The five factors that count in the documentation of an API, from more than 440 developers. The most severe obstacles come from the documentation.
- **Limit**: About libraries of code, before the web APIs of today.
- **Criteria**: Fields and parameters described, Operations described, Examples that match the contract, API presented

### 105 participants {#rest-rules}

Justus Bogner, Sebastian Kotstein, Timo Pfaff. *Do RESTful API design rules have an impact on the understandability of Web APIs?* Empirical Software Engineering 28, article 132, 2023. DOI 10.1007/s10664-023-10367-y. [Source](https://link.springer.com/article/10.1007/s10664-023-10367-y)

> For 11 of 12 rules, we identified a significant negative impact on understandability for the violation treatment.

- **Found**: Rules that are broken make an API harder to understand. The verb in the path has the strongest effect of its group (Cohen d of 2.17).
- **Limit**: Measured on people, not on agents.
- **Criteria**: HTTP methods used as defined, Paths without a verb

### Long responses {#long-responses}

Kiran Kate, Tejaswini Pedapati, Kinjal Basu, Yara Rizk, Vijil Chenthamarakshan, Subhajit Chaudhury, Mayank Agarwal, Ibrahim Abdelaziz. *LongFuncEval: Measuring the effectiveness of long context models for function calling*. arXiv:2505.10570v1, 30 April 2025. [Source](https://arxiv.org/abs/2505.10570)

> a 7% to 91% degradation in answer retrieval as the tool responses length increases

- **Found**: The longer the response of a tool, the fewer right answers an agent finds in it.
- **Limit**: The loss depends a lot on the model. 10,000 tokens is the smallest size tried, not a proven breaking point.
- **Alert**: Lower the maximum of the pages that are too long

## Standards

### OpenAPI {#openapi}

OpenAPI Initiative. *OpenAPI Specification*, 3.0.3 (20 February 2020) and 3.1.1 (24 October 2024).

| Place | Passage | Criteria |
| --- | --- | --- |
| [3.0.3, Operation](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operation-object) | A short summary of what the operation does. […] A verbose explanation of the operation behavior. | Summary and description |
| [3.0.3, Operation](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operation-object) | The id MUST be unique among all operations described in the API. | Operations with a unique identifier |
| [3.0.3, Responses](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#responses-object) | documentation is expected to cover a successful operation response and any known errors | Success response described, Expected errors declared |
| [3.0.3, Data types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types) | As defined by `full-date` - RFC3339 | Dates with their format |
| [3.0.3, Link](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#link-object) | The `Link object` represents a possible design-time link for a response. | Links between operations |
| [3.0.3, Operation](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operation-object) | A declaration of which security mechanisms can be used for this operation. | Authentication declared |
| [3.1.1, Schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.1.md#schema-object) | This object is a superset of the JSON Schema Specification Draft 2020-12. | OpenAPI 3.1 or later |
| [3.1.1, OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.1.md#fixed-fields) | The incoming webhooks that MAY be received as part of this API | Events sent |

### AsyncAPI {#asyncapi}

AsyncAPI Initiative. *AsyncAPI Specification*, 3.1.0.

| Place | Passage | Criteria |
| --- | --- | --- |
| [Operation](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#operationObjectAction) | Use `send` when it's expected that the application will send a message to the given `channel`, and `receive` when the application should expect receiving messages | AsyncAPI 3, Operations explained |
| [Channel](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#channelObjectDescription) | An optional description of this channel. | Channels described |
| [Message](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#messageObject) | Describes a message received on a given channel and operation. | Messages explained |
| [Message, payload](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#messageObjectPayload) | Definition of the message payload. | Contents defined |
| [Server](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#serverObject) | This object is used to capture details such as URIs, protocols and security configuration. | Complete server |
| [Server, protocol](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#serverObjectProtocol) | The protocol this server supports for connection. | Encrypted connection |
| [Server, security](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#serverObjectSecurity) | A declaration of which security schemes can be used with this server. | Access declared |
| [Default content type](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#defaultContentTypeString) | A string representing the default content type to use when encoding/decoding a message's payload. | Format of the content |
| [Bindings](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#definitionsBindings) | a mechanism to define protocol-specific information | Settings of the protocol |
| [Correlation ID](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#correlationIdObject) | An object that specifies an identifier at design time that can used for message tracing and correlation. | Messages that can be followed |

### CloudEvents {#cloudevents}

Cloud Native Computing Foundation. *CloudEvents Specification*.

| Place | Passage | Criteria |
| --- | --- | --- |
| [id](https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md#id) | Consumers MAY assume that Events with identical `source` and `id` are duplicates. | Duplicates recognised |

### RFC 9110 {#rfc-9110}

R. Fielding, M. Nottingham, J. Reschke. *HTTP Semantics*. RFC 9110, June 2022.

| Place | Passage | Criteria |
| --- | --- | --- |
| [§ 9.3.1](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.1) | content received in a GET request has no generally defined semantics | HTTP methods used as defined |
| [§ 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) | A client SHOULD NOT automatically retry a request with a non-idempotent method unless it has some means to know that the request semantics are actually idempotent | Idempotency |
| [§ 15.3.3](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.3) | the request has been accepted for processing, but the processing has not been completed | Long work that can be followed |
| [§ 15.5.10](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.10) | the request could not be completed due to a conflict with the current state of the target resource | Duplicates handled on creation |
| [§ 10.2.3](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.3) | to indicate how long the user agent ought to wait before making a follow-up request | Delay before trying again |
| [§ 4.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-4.2.2) | A client MUST ensure that its HTTP requests for an "https" resource are secured, prior to being communicated | Encrypted connection |
| [§ 13](https://www.rfc-editor.org/rfc/rfc9110.html#section-13) | to prevent the "lost update" problem: one client accidentally overwriting the work of another client that has been acting in parallel | Protection against overwriting |

### RFC 9457 {#rfc-9457}

M. Nottingham, E. Wilde, S. Dalal. *Problem Details for HTTP APIs*. RFC 9457, July 2023.

| Place | Passage | Criteria |
| --- | --- | --- |
| [§ 1](https://www.rfc-editor.org/rfc/rfc9457) | cannot always convey enough information about errors to be helpful | Stable errors |

### RFC 9700 {#rfc-9700}

T. Lodderstedt, J. Bradley, A. Labunets, D. Fett. *Best Current Practice for OAuth 2.0 Security*. RFC 9700, January 2025.

| Place | Passage | Criteria |
| --- | --- | --- |
| [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) | The resource owner password credentials grant [RFC6749] MUST NOT be used. | Safe authentication |
| [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) | Clients MUST NOT pass access tokens in a URI query parameter | Safe authentication |
| [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) | The privileges associated with an access token SHOULD be restricted to the minimum required | A precise right for each operation |

### RFC 6749 {#rfc-6749}

D. Hardt. *The OAuth 2.0 Authorization Framework*. RFC 6749, October 2012.

| Place | Passage | Criteria |
| --- | --- | --- |
| [Abstract](https://www.rfc-editor.org/rfc/rfc6749#section-4.1) | enables a third-party application to obtain limited access to an HTTP service | Acting for a person |

### RFC 6585 {#rfc-6585}

M. Nottingham, R. Fielding. *Additional HTTP Status Codes*. RFC 6585, April 2012.

| Place | Passage | Criteria |
| --- | --- | --- |
| [§ 4](https://www.rfc-editor.org/rfc/rfc6585) | the user has sent too many requests in a given amount of time ("rate limiting") | Call limit announced |
| [§ 4](https://www.rfc-editor.org/rfc/rfc6585) | MAY include a Retry-After header indicating how long to wait before making a new request | Delay before trying again |

### RFC 9745 {#rfc-9745}

S. Dalal, E. Wilde. *The Deprecation HTTP Response Header Field*. RFC 9745, March 2025.

| Place | Passage | Criteria |
| --- | --- | --- |
| [Abstract](https://www.rfc-editor.org/rfc/rfc9745) | The Deprecation HTTP response header field is used to signal to consumers of a resource | End of life announced |

### RFC 3339 {#rfc-3339}

G. Klyne, C. Newman. *Date and Time on the Internet: Timestamps*. RFC 3339, July 2002.

| Place | Passage | Criteria |
| --- | --- | --- |
| [§ 1](https://www.rfc-editor.org/rfc/rfc3339) | Date and time formats cause a lot of confusion and interoperability problems on the Internet. | Dates with their format |

### OWASP {#owasp}

OWASP. *API Security Top 10*, 2023, API4:2023 Unrestricted Resource Consumption and API8:2023 Security Misconfiguration.

| Place | Passage | Criteria |
| --- | --- | --- |
| [API4:2023](https://github.com/OWASP/API-Security/blob/master/editions/2023/en/0xa4-unrestricted-resource-consumption.md) | An API is vulnerable if at least one of the following limits is missing […] Number of records per page to return in a single request-response | Alert: Write the maximum of each list |
| [API8:2023](https://github.com/OWASP/API-Security/blob/master/editions/2023/en/0xa8-security-misconfiguration.md) | Transport Layer Security (TLS) is missing | Encrypted connection |

## Practices and drafts

They prove less than a standard: the criterion is worth 2 points.

### AIP-158 {#aip-158}

Google. *API Improvement Proposal 158: Pagination*, 2019.

| Place | Passage | Criteria |
| --- | --- | --- |
| [AIP-158](https://google.aip.dev/158) | it is important that collections be paginated | Lists given in pages, One way to page |

### AIP-163 {#aip-163}

Google. *API Improvement Proposal 163: Change validation*, 2019.

| Place | Passage | Criteria |
| --- | --- | --- |
| [AIP-163](https://google.aip.dev/163) | a user wants to validate an intended change to see what the result will be before actually making the change | Dry run of a change |

### Azure OpenAI {#azure-openai}

Microsoft. *Structured outputs*, Azure OpenAI documentation, read on 28 December 2026.

| Place | Passage | Criteria |
| --- | --- | --- |
| [Nesting depth](https://learn.microsoft.com/azure/foundry/openai/how-to/structured-outputs#json-schema-support-and-limitations) | A schema can have up to 100 object properties total, with up to five levels of nesting. | Alert: Lighten what is too large to send |

### RateLimit {#ratelimit-draft}

R. Polli, A. Martinez Ruiz, D. Miller. *RateLimit header fields for HTTP*. draft-ietf-httpapi-ratelimit-headers-12, 20 November 2026.

| Place | Passage | Criteria |
| --- | --- | --- |
| [Abstract](https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/) | This document defines the RateLimit-Policy and RateLimit HTTP header fields for servers to advertise their quota policies | Pace of the calls |

The criteria marked "practice" in the grid have no proof. They are worth 2 points.

## See also

- [Contract points](contract-points.md): look up the points and the check of each criterion.
- [What the points of a contract judge](../explanations/what-the-points-judge.md): understand when a status rises or falls.
