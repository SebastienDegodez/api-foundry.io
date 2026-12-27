---
title: "Auditer un contrat dans une pipeline"
description: "Faire échouer un build sur une erreur de contrat et envoyer les constats à votre outil de revue de code en SARIF."
sidebar_position: 2
---

# Auditer un contrat dans une pipeline

Arrêtez un contrat qui a des erreurs avant son merge, et montrez les constats dans la revue de code.

![Auditer un contrat dans un terminal : deux erreurs, un avertissement, code de sortie 2](../../../../../../static/img/fr/audit-a-contract.gif)

## Prérequis

- Le binaire `foundry` dans le `PATH`. Pour le construire : `dotnet publish src/Foundry.Cli -c Release -r linux-x64`.
- Un contrat OpenAPI 3.x dans votre dépôt.

## 1. Lancer l'audit

```sh
foundry audit --contract orders.yaml --sarif orders.sarif
```

Vous obtenez :

```text
Orders API 1.0, ruleset foundry v1
error audit.references v1 GET /orders:10: Unresolved reference #/components/schemas/Order
error audit.error-responses v1 GET /orders:5: No 4xx response declared
warning audit.examples v1 GET /orders:5: Missing examples
3 findings: 2 errors, 1 warnings
Written: orders.sarif
```

Chaque ligne donne le niveau, la règle et sa version, l'opération et sa ligne dans le fichier.

La commande sort avec `2` quand un constat est une erreur, ce qui fait échouer l'étape. Des avertissements seuls sortent
avec `0`.

## 2. Appliquer les règles de votre équipe

Donnez le dossier qui contient le `.foundry/` de votre équipe. Son nom est celui de l'espace d'équipe.

```sh
foundry audit --contract orders.yaml --team-space payments-team --sarif orders.sarif
```

La première ligne nomme le jeu de règles de votre équipe, par exemple `payments-team v3`. Les niveaux que vous avez
choisis s'appliquent, et les règles de sécurité aussi quand `sets` nomme `security`. Sans `--team-space`, le jeu de
règles est `foundry v1`.

## 3. Publier les constats

Envoyez `orders.sarif` à votre outil de revue de code, même quand l'audit échoue. Avec GitHub Actions :

```yaml
permissions:
  contents: read
  security-events: write

steps:
  # récupération du dépôt et installation de foundry
  - run: foundry audit --contract orders.yaml --sarif orders.sarif
  - uses: github/codeql-action/upload-sarif@<commit> # épinglez la version de votre choix
    if: always()
    with:
      sarif_file: orders.sarif
```

## En cas de problème

### L'écran et la pipeline ne trouvent pas la même chose

La pipeline tourne sans `--team-space` et applique donc `foundry v1`. Donnez le dossier de votre équipe : la première
ligne de la sortie nomme alors le même jeu de règles que l'écran.

### La commande sort avec `64` ou `1`

`64` : le dossier ne contient pas `.foundry/`, ou son nom n'est pas celui d'un espace d'équipe. `1` :
`.foundry/rules/audit.yaml` est illisible, ou nomme une règle, un jeu ou un niveau qui n'existe pas. Le message le nomme.

## Et ensuite

- [Choisir les règles d'audit de votre équipe](../team/choose-audit-rules.md)
- [Règles d'audit](../../references/audit-rules.md) : la liste complète
