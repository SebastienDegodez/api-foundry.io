---
slug: /
title: "API Foundry documentation"
description: "Give every API a contract you can trust and examples ready to mock, with a review before anything leaves."
sidebar_position: 1
---

# API Foundry documentation

Give every API a contract you can trust, examples ready to mock, and a page developers and agents can read.

API Foundry works from what you already have: your OpenAPI contracts, your Gherkin scenarios and the traffic of your test
environments. It proposes, you review, and [Microcks](https://microcks.io) serves the result.

## Start here

- [Quickstart](tutorials/quickstart.md): run API Foundry on your laptop and audit a first contract.
- [What is API Foundry?](overview/what-is-api-foundry.md): see what it produces, and for whom.

## Set up with your agent

Paste this prompt into your coding agent:

```text
Read https://sebastiendegodez.github.io/api-foundry.io/llms.txt, then help me with API Foundry. Ask me first what I want: discover an API from its traffic, build examples for Microcks, or generate the client of an API.
```

Every page has an **Agent** button that copies it as Markdown. You can also add `.md` to its address.

## Follow a journey

- [Discover your APIs](tutorials/discover-your-apis/contract-from-traffic.md): plug in OpenTelemetry, get a contract, find
  your Arazzo workflows.
- [Build your examples](tutorials/build-examples/examples-from-a-feature.md): turn scenarios into examples, with or without
  AI.
- [Document your APIs](tutorials/document-your-apis/read-and-try.md): read an API, try it on its mock, generate its client.
- [Check your contracts](tutorials/check-your-contracts/find-security-risks.md): find the security risks of a contract, from
  the OWASP API Security Top 10.

## Find your way

The documentation follows [Diátaxis](https://diataxis.fr). Pick the section that matches what you need now:

- [Tutorials](tutorials/index.md): learn by doing, on a sample that runs on your laptop.
- [How-to guides](guides/index.md): solve one task in your own project.
- [Explanations](explanations/index.md): understand why API Foundry works this way.
- [References](references/index.md): look up a command, a file or a rule.
