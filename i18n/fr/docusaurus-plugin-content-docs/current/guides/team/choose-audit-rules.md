---
title: "Choisir les règles d'audit de votre équipe"
description: "Changer le niveau d'une règle, en désactiver une ou activer les règles de sécurité pour l'écran Audit."
sidebar_position: 1
---

# Choisir les règles d'audit de votre équipe

Faites suivre à l'écran **Audit** les règles décidées par votre équipe.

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

## 2. Lancer l'audit

Ouvrez **Audit** et cliquez sur **Lancer l'audit**. Le jeu de règles affiché est maintenant celui de votre équipe, comme
`payments-team v1`.

## 3. Monter la version à chaque changement

Montez `version` chaque fois que vous changez le fichier : chaque constat cite le jeu de règles qui l'a produit.

## En cas de problème

### L'écran Audit refuse les règles

Une règle, un jeu ou un niveau est mal écrit, ou vous réglez le niveau d'une règle `security.*` sans activer le jeu
`security`. Le message nomme l'entrée.

### La pipeline applique encore les anciennes règles

`foundry audit` applique toujours le jeu de règles intégré. Seul l'écran lit ce fichier.

## Et ensuite

- [Règles d'audit](../../references/audit-rules.md) : la liste complète
