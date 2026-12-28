---
title: "Generate a client from a contract"
description: "Write the typed client of an API, in one of eight languages, from a contract file or address, without a server."
sidebar_position: 3
---

# Generate a client from a contract

Write the typed client of an API from its contract alone, in the language of your project.

You need no API Foundry server and no token: a file on your machine, or an address anyone can read, is enough.

![Generate a C# client from a contract file, then list the code](../../../static/img/en/client-from-a-contract.gif)

## Prerequisites

- The `foundry` binary in the `PATH`. To build it: `dotnet publish src/Foundry.Cli -c Release -r linux-x64`.
- An OpenAPI 3.x contract in one file.

## 1. Generate the client

Run the command at the root of your repository. Give a file:

```sh
foundry client generate --contract order-api-1.3.yaml --lang csharp
```

Or an `https` address:

```sh
foundry client generate --contract https://contracts.example.com/order-api.yaml --lang csharp
```

You get:

```text
Kiota wrote the client of Order API 1.3 in src/Generated/OrderAPI/ (OrderAPIClient).
Its packages, as Kiota lists them: Microsoft.Kiota.Abstractions, Microsoft.Kiota.Http.HttpClientLibrary, ...
The contract gives no address its code can call: give the one of the API (BaseUrl) before the first call.
```

The output also gives the version of Kiota and of each package.

| `--lang` | The code goes to |
| --- | --- |
| `csharp` | `src/Generated/<Api>/` |
| `python` | `src/generated/<api>/` |
| `java` | `src/main/java/generated/<api>/` |
| `typescript` | `src/api/generated/<api>/` |
| `go` | `internal/generated/<api>/` |
| `php` | `generated/<Api>/` |
| `ruby` | `lib/generated/<api>/` |
| `dart` | `lib/src/generated/<api>/` |

Three languages need one more thing from your project:

- **Go**: run the command in the folder of your `go.mod`. The code imports itself by the name of your module.
- **TypeScript**: set `"exactOptionalPropertyTypes": false` in `tsconfig.json`, or the code does not compile.
- **PHP**: add `"Generated\\": "generated/"` to `autoload.psr-4` in `composer.json`.

## 2. Add the packages

Add the packages the command lists to your project. Then commit the generated code with its `kiota-lock.json`, which keeps
the operations you chose.

## 3. Set the address of the API

The client calls the first server of the contract. When the contract gives no usable server, as here, set `BaseUrl` before
the first call.

## Generate only what you call

Name the operations with their `operationId`:

```sh
foundry client generate --contract order-api-1.3.yaml --lang csharp --ops createOrder
```

The lock remembers them: the next run without `--ops` generates the same operations.

## Troubleshooting

### `--contract reads a file or an address, without a Foundry instance`

`--update`, `--project`, `--foundry-url` and `--team-space-id` need a server. Remove them.

### The address is refused

Only `https` is accepted, except on your own machine, and the contract must be readable without signing in. Download the
file and give its path instead.

### The contract points to other files

Bundle it into one file first.

## Next steps

- [Generate the client of an API](../../tutorials/document-your-apis/generate-a-client.md): start from the portal, against
  the mock.
- [Choose the client languages of your instance](../instance/choose-client-languages.md): offer only the languages your
  company supports.
- [Command line](../../references/cli.md): see every command and exit code.
