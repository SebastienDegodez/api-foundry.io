---
title: "Choose the client languages of your instance"
description: "Offer the typed clients of your APIs only in the languages your company supports."
sidebar_position: 1
---

# Choose the client languages of your instance

Offer the typed clients of your APIs only in the languages your company supports.

API Foundry offers eight languages. Your list replaces them, for every team and for your partners.

## Prerequisites

- The right to change the settings of the API Foundry server and to restart it.

## 1. Write the list

Give the languages in the order you want to show them, separated by commas. The first one is selected on the page.

| You run API Foundry with | You set |
| --- | --- |
| Environment variables | `FOUNDRY_CLIENTS_LANGUAGES=csharp,typescript` |
| The Helm chart | `clients.languages: [csharp, typescript]` |

To try it on the sample, from the root of the repository:

```sh
cd samples/docker-compose
FOUNDRY_CLIENTS_LANGUAGES=csharp,typescript docker compose up -d
```

The possible values are `csharp`, `java`, `python`, `typescript`, `go`, `php`, `ruby` and `dart`.

## 2. Check the page of an API

Restart the server, then open the tab **SDK** of an API. It shows C#, then TypeScript, and nothing else.

## 3. Check the command line

Ask the server for a language that is not in the list:

```sh
foundry client generate 'Underwriting cases' --lang php
```

The command writes no file and answers:

```text
php is not offered here. Languages offered: csharp, typescript
```

## What the list does not change

| Case | What happens |
| --- | --- |
| A client already generated in a language you removed | Its code stays. The command no longer updates it |
| `foundry client generate --contract` | Every language stays available: no server is asked |
| An older command line | It keeps every language |
| A .NET SDK repository, when you remove `csharp` | It is still regenerated. No new one can be created |

## Troubleshooting

### The server does not start: « is no language Foundry writes a client in »

The message names the wrong value and the possible ones. Correct it, then restart.

### The server does not start: « names no language »

The list is empty. Give one language at least, or remove the setting to offer them all.

## Next steps

- [Generate the client of an API](../../tutorials/document-your-apis/generate-a-client.md): follow what a developer does.
- [Generate a client from a contract](../automation/generate-a-client-from-a-contract.md): see where the code goes in each
  language.
