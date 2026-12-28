---
title: "Command line"
description: "The commands of foundry, the settings they share and their exit codes."
sidebar_position: 1
---

# Command line

Find every `foundry` command, the settings they share and their exit codes.

`foundry <command> --help` prints every option.

## Commands that run alone

They read files, or an API imported in Microcks, and need no API Foundry server.

| Command | What it does |
| --- | --- |
| `foundry generate` | Generates the examples of a contract and checks them |
| `foundry audit` | Audits a contract with the built-in ruleset, or the one of a team, and writes a SARIF 2.1.0 report with `--sarif` |
| `foundry score` | Counts the [points](contract-points.md) of a contract file, and lists what to correct; `--json` writes them for a script |
| `foundry client generate --contract` | Generates the typed client of a contract, from a file or an `https` address |

For `generate` and `audit`, `--contract` takes a file path, or `microcks:<API name>:<version>`.

## Commands that call a server

| Command | What it does |
| --- | --- |
| `foundry review` | Lists, accepts, corrects, rejects, approves, previews or downloads a proposal |
| `foundry pr` | Opens the pull request of a proposal |
| `foundry traffic` | Imports a HAR file into the traffic of the team space |
| `foundry divergences` | Lists the gaps between the contracts and their traffic |
| `foundry workflows` | Builds Arazzo workflows from the traffic, or completes the examples of an Arazzo document |
| `foundry correction` | Previews the corrected version of an audited contract; `--open` opens its pull request |
| `foundry apis` | Lists the APIs of the catalogue, with the [status](contract-points.md) of each contract |
| `foundry call` | Calls an operation on its mock, or on its test environment with `--target recette` |
| `foundry client generate` | Generates the typed client of an API of the catalogue, aimed at its mock |
| `foundry migrate` | Lists the lines of your code a breaking change touches; `--apply` writes the fixes |

| Setting | Option | Variable |
| --- | --- | --- |
| Address of the server | `--foundry-url` | `FOUNDRY_URL` |
| Your bearer token, sent over HTTPS only (except to the local machine) | none | `FOUNDRY_TOKEN` |
| Team space | `--team-space-id` | `FOUNDRY_TEAM_SPACE` |

## Options of `foundry generate`

| Option | Meaning | Default |
| --- | --- | --- |
| `--team-space` | The folder holding `.foundry/`, named with lower-case letters, digits and `-` | current directory |
| `--technique` | A technique to run: `nominal`, `declared-error`, `boundary-values`, `equivalence-partitions` | the standard ones |
| `--output-directory` | Where the files are written | current directory |
| `--out` | `files`, or `zip` for one archive | `files` |
| `--merge-into` | The examples file the new examples are added to; not with `--out zip` | none |
| `--report-json` | Where to write the report for a machine; `--report-schema` prints its schema | none |

## Options of `foundry audit`

| Option | Meaning | Default |
| --- | --- | --- |
| `--contract` | The contract file, or `microcks:<API name>:<version>` | required |
| `--team-space` | The folder holding `.foundry/`, whose audit rules apply | none: `foundry v1` |
| `--sarif` | Where to write the SARIF report | none |

## Options of `foundry client generate`

| Option | Meaning | Default |
| --- | --- | --- |
| `--lang` | `csharp`, `java`, `python`, `typescript`, `go`, `php`, `ruby` or `dart` | required |
| `--contract` | A contract file or an `https` address, read without a server | the contract of the catalogue |
| `--ops` | The operations to generate, by `operationId`, separated by commas | those of the lock, else all |
| `--update` | Moves the client to the contract in force; not with `--contract` | the version of the lock |

## Exit codes

| Code | Meaning |
| --- | --- |
| `0` | Success: no check failed |
| `1` | The command could not run: file, contract, Microcks or server |
| `2` | `generate`, `workflows`, `correction`, `pr`: a check failed. `audit`: a finding is an error. `divergences`: there is a gap |
| `3` | `generate --merge-into`: nothing new to add |
| `64` | The command line is not valid |
| `130` | Interrupted |

`foundry call` has its own codes:

| Code | Meaning |
| --- | --- |
| `0` | Success |
| `1` | The call was not sent |
| `2` | A 4xx error the contract declares |
| `3` | An answer the contract does not declare, any 5xx, or no answer |

No code ever says whether an implementation conforms to its contract: testing it is the work of Microcks.

## See also

- [Generate examples in a pipeline](../guides/automation/generate-in-a-pipeline.md)
- [Audit a contract in a pipeline](../guides/automation/audit-a-contract.md)
- [Generate a client from a contract](../guides/automation/generate-a-client-from-a-contract.md)
- [Why a person always decides](../explanations/why-a-person-decides.md)
