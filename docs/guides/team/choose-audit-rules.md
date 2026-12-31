---
title: "Choose the audit rules of your team"
description: "Change the level of a rule, switch one off, or turn on the security rules for the Quality screen."
sidebar_position: 1
---

# Choose the audit rules of your team

Make the **Quality** screen follow the rules your team agreed on.

## Prerequisites

- Write access to the repository that holds your team's `.foundry/` folder.

## 1. Write the rules

Create `.foundry/rules/audit.yaml`. This one turns the security rules on and the naming rule off:

```yaml
version: 1
sets:
  - security
levels:
  audit.naming: disabled
```

A rule you do not name keeps its default level.

Open **Settings** › **Context** to check the result. The table **Audit rules** shows each rule, the OWASP category of the security ones, and
the level your team gave it.

![The audit rules of payments-team: the ten security rules are on, audit.naming is disabled](../../../static/img/en/audit-rules.png)

## 2. Run the audit

Open **Quality** and click **Run audit**. The ruleset shown is now the one of your team, such as `payments-team v1`.

A finding of a security rule names its category, such as `API2:2023`.

## 3. Raise the version at each change

Raise `version` each time you change the file: every finding cites the ruleset that produced it.

## Troubleshooting

### The Quality screen refuses the rules

A rule, a set or a level is misspelt, or you set the level of a `security.*` rule without turning on the set
`security`. The message names the entry.

### The pipeline still uses the old rules

`foundry audit` reads this file only when you give the folder of your team with `--team-space`.

## Next steps

- [Find the security risks of a contract](../../tutorials/check-your-contracts/find-security-risks.md): see the ten security
  rules at work on the sample.
- [Audit rules](../../references/audit-rules.md): look up what each rule finds.
