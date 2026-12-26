---
title: "Generate the client of an API"
description: "Copy one command from the page of an API and get its typed .NET client, aimed at the mock."
sidebar_position: 2
---

# Generate the client of an API

Copy one command from the page of an API, and get its typed .NET client.

The client calls the mock first, so you can start before the real API is ready.

![Copy the command from the SDK tab, run it, and list the generated code](../../../static/img/en/generate-a-client.gif)

> **Before you start**
>
> - [Read an API and try it](read-and-try.md): you know the API Underwriting cases.

## 1. Copy the command

1. Open http://localhost:8084, signed in as `karim`, password `karim-password`.
2. Open **Catalogue**, then click **Operations** on the card `Underwriting cases`.
3. Open the tab **SDK**.
4. Click **Copy the command**.

![The SDK tab: the .NET client is ready, with the command to copy and what the client is made from](../../../static/img/en/portal-sdk.png)

The command is short:

```sh
foundry client generate 'Underwriting cases' --lang csharp
```

## 2. Run it

In your own project, you would run this command at the root of your repository. Here, a script runs it for you in a
container, so you have nothing to install. From the root of the repository:

```sh
bash samples/docker-compose/walkthroughs/3-document-your-apis/2-generate-a-client/play.sh
```

Press **Enter** at each pause until the client is written. The first run builds the container, which takes a few minutes.

## 3. Look at the code

Open `samples/docker-compose/out/src/Generated/UnderwritingCases`. This folder plays the repository of the developer.

| You find | It is |
| --- | --- |
| `UnderwritingCasesClient.cs` | The entry point, already aimed at the mock |
| A builder per operation | The calls, typed |
| A class per schema | The bodies you send and receive |
| `kiota-lock.json` | The version of the contract the code was made from |

Run the script again: the same contract gives the same code. When the contract changes, you generate again and read the
difference in a pull request.

## Next steps

- [Generate a client from a contract](../../guides/automation/generate-a-client-from-a-contract.md): do it from a file or an
  address, without a server.
- [Command line](../../references/cli.md): set the address of the server and your token.
