---
title: "Read an API and try it"
description: "Find an API in the portal, read an operation, call its mock and hand it to an AI agent."
sidebar_position: 1
---

# Read an API and try it

Find an API in the portal, understand it, and get a first answer without writing code.

You are a developer. You need the API Underwriting cases, and you have never seen it. The portal gives you one page with
its operations, its reviewed examples and its mock.

![Find an API, read an operation, try it on the mock and copy its context](../../../static/img/en/read-and-try.gif)

> **Before you start**
>
> - The sample runs: [Quickstart](../quickstart.md), step 1.

## 1. Find the API

1. Open http://localhost:8084 and sign in as `karim`, password `karim-password`.
2. Open **Catalogue**.

![The catalogue: one card per API, with its name, its type, its team and its version](../../../static/img/en/portal-catalogue.png)

Each card says which API it is: its name, its type, its team and its version. Your own cards may differ a little, depending on
the tutorials you did before. A card has one alert, « breaking change », when a proposed version breaks a consumer.

The rest is on demand. **Quality**, at the top, compares the points, the examples and the audit of the APIs.

Click the card `Underwriting cases`.

## 2. Read an operation

Click `POST /underwriting-cases`.

![The page of the operation: its request fields with their rules, a reviewed example, the address of the mock](../../../static/img/en/portal-operation.png)

You see:

- **Request fields**: each field with its rule. `siren` is nine digits, `product` accepts one value;
- **Reviewed and delivered examples**: a request and its answer, with the name of the person who reviewed them;
- on the right, the card of the API and the address of its mock.

Nobody writes this page by hand: it comes from the contract and from what the team delivered.

## 3. Try it on the mock

1. On the right, click **Try**. The panel **Try on the mock** opens, with the example `atelier-durand`.
2. In the panel, click **Try**.

![Try on the mock: the request of the example, and the answer 202 of the mock](../../../static/img/en/portal-try.png)

The mock answers 202, with the case `UW-1002`. You called no real system, and you know what to expect from this one.

## 4. Give it to your agent

Click **Copy the context for an agent**, then paste it in a text editor. You get the operation, its rules, its examples
and the address of its mock, in Markdown: what an AI agent needs to write a correct call.

Then click **For agents**, at the top, and open **Catalogue index for agents (llms.txt)**. It lists the public APIs, for an
agent that looks for one by itself. The APIs of the sample are internal, so its list is empty.

## Next steps

- [Generate the client of an API](generate-a-client.md): get typed code for this API.
- [Examples from a feature](../build-examples/examples-from-a-feature.md): see how a team makes the examples you just read.

To replay this tutorial with a script that checks each step, run:

```sh
bash samples/docker-compose/walkthroughs/3-document-your-apis/1-read-and-try/play.sh
```
