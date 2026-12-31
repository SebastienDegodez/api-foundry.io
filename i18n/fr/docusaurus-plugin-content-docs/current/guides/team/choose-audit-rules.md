---
title: "Choisir les règles d'audit de votre équipe"
description: "Changer le niveau d'une règle, en désactiver une ou activer les règles de sécurité pour l'écran Qualité."
sidebar_position: 1
---

# Choisir les règles d'audit de votre équipe

Faites suivre à l'écran **Qualité** les règles décidées par votre équipe.

## Prérequis

- Le droit d'écrire dans le dépôt qui contient le dossier `.foundry/` de votre équipe.

## 1. Écrire les règles

Créez `.foundry/rules/audit.yaml`. Celui-ci active les règles de sécurité et désactive la règle de nommage :

```yaml
version: 1
sets:
  - security
levels:
  audit.naming: disabled
```

Une règle que vous ne nommez pas garde son niveau par défaut.

Ouvrez **Réglages** › **Contexte** pour vérifier le résultat. Le tableau **Règles d'audit** montre chaque règle, la catégorie OWASP de celles
de sécurité, et le niveau que votre équipe lui donne.

![Les règles d'audit de payments-team : les dix règles de sécurité sont actives, audit.naming est désactivée](../../../../../../static/img/fr/audit-rules.png)

## 2. Lancer l'audit

Ouvrez **Qualité** et cliquez sur **Lancer l'audit**. Le jeu de règles affiché est maintenant celui de votre équipe, comme
`payments-team v1`.

Le constat d'une règle de sécurité nomme sa catégorie, comme `API2:2023`.

## 3. Monter la version à chaque changement

Montez `version` chaque fois que vous changez le fichier : chaque constat cite le jeu de règles qui l'a produit.

## En cas de problème

### L'écran Qualité refuse les règles

Une règle, un jeu ou un niveau est mal écrit, ou vous réglez le niveau d'une règle `security.*` sans activer le jeu
`security`. Le message nomme l'entrée.

### La pipeline applique encore les anciennes règles

`foundry audit` ne lit ce fichier que si vous donnez le dossier de votre équipe avec `--team-space`.

## Et ensuite

- [Trouver les risques de sécurité d'un contrat](../../tutorials/check-your-contracts/find-security-risks.md) : voir les dix
  règles de sécurité à l'œuvre sur l'exemple.
- [Règles d'audit](../../references/audit-rules.md) : chercher ce que chaque règle trouve.
