---
title: "Audit a contract in a pipeline"
description: "Fail a build on a contract error and send the findings to your code review tool as SARIF."
sidebar_position: 2
---

# Audit a contract in a pipeline

Stop a contract with errors before it is merged, and show the findings in the code review.

![Audit a contract in a terminal: two errors, one warning, exit code 2](../../../static/img/en/audit-a-contract.gif)

## Prerequisites

- The `foundry` binary in the `PATH`. To build it: `dotnet publish src/Foundry.Cli -c Release -r linux-x64`.
- An OpenAPI 3.x contract in your repository.

## 1. Run the audit

```sh
foundry audit --contract orders.yaml --sarif orders.sarif
```

You get:

```text
Orders API 1.0, ruleset foundry v1
error audit.references v1 GET /orders:10: Unresolved reference #/components/schemas/Order
error audit.error-responses v1 GET /orders:5: No 4xx response declared
warning audit.examples v1 GET /orders:5: Missing examples
3 findings: 2 errors, 1 warnings
Written: orders.sarif
```

Each line gives the level, the rule and its version, the operation and its line in the file.

The command exits with `2` when a finding is an error, which fails the step. Warnings alone exit with `0`.

## 2. Apply the rules of your team

Give the folder that holds the `.foundry/` of your team. Its name is the name of the team space.

```sh
foundry audit --contract orders.yaml --team-space payments-team --sarif orders.sarif
```

The first line names the ruleset of your team, such as `payments-team v3`. The levels you chose apply, and so do the
security rules when `sets` names `security`. Without `--team-space`, the ruleset is `foundry v1`.

## 3. Publish the findings

Upload `orders.sarif` to your code review tool, even when the audit fails. On GitHub Actions:

```yaml
permissions:
  contents: read
  security-events: write

steps:
  # checkout and installation of foundry
  - run: foundry audit --contract orders.yaml --sarif orders.sarif
  - uses: github/codeql-action/upload-sarif@<commit> # pin the release you trust
    if: always()
    with:
      sarif_file: orders.sarif
```

## Troubleshooting

### The screen and the pipeline do not find the same things

The pipeline runs without `--team-space`, so it applies `foundry v1`. Give the folder of your team: the first line of the
output then names the same ruleset as the screen.

### The command exits with `64` or `1`

`64`: the folder does not hold `.foundry/`, or its name is not a team space name. `1`: `.foundry/rules/audit.yaml` cannot be
read, or names a rule, a set or a level that does not exist. The message names it.

## Next steps

- [Choose the audit rules of your team](../team/choose-audit-rules.md)
- [Audit rules](../../references/audit-rules.md): the full list
