---
title: "Les notions principales"
description: "Les mots d'API Foundry : contrat, exemple, proposition, origine, espace d'équipe, écart, workflow."
sidebar_position: 2
---

# Les notions principales

Apprenez les huit mots qui reviennent à chaque page, dans l'ordre où vous les rencontrez.

## Contrat

Le document OpenAPI d'une API. API Foundry le lit dans Microcks, dans un dépôt Git ou dans un fichier que vous donnez.

## Exemple

Une requête et la réponse attendue, avec des valeurs vraisemblables. Microcks le sert comme simulation et l'utilise
dans ses tests. API Foundry écrit les exemples au format `APIExamples` de Microcks.

## Proposition

Ce qu'API Foundry prépare et vous soumet : des exemples, un contrat, une correction. **Rien ne part avant votre
décision** : accepter, corriger ou rejeter. La proposition part ensuite en pull request ou en ZIP.

![La revue de cinq exemples : la technique de chacun, l'origine de ses valeurs et la raison de celui qui est choisi](../../../../../static/img/fr/feature-review.png)

## Origine

Chaque valeur dit d'où elle vient : le contrat, un scénario Gherkin, un dictionnaire de l'équipe, le trafic, un
générateur. Sur l'image ci-dessus, ce sont les étiquettes de la colonne **Origine des valeurs**.
[D'où vient une valeur](../explanations/where-a-value-comes-from.md) explique leur ordre.

## Espace d'équipe

Le lieu d'une équipe : ses contrats, ses propositions, ses décisions. Ses réglages et ses valeurs métier vivent dans le
dossier [`.foundry/`](../references/team-folder.md) de son dépôt.

## Graine

Une valeur que l'équipe choisit une fois (`seed`). Avec le même contrat, les mêmes dictionnaires et la même graine, une
génération donne les mêmes fichiers.

## Trafic et écarts

API Foundry peut recevoir les traces OpenTelemetry d'un environnement de test. Un **écart** est une différence entre un
contrat et ce trafic : un champ non déclaré, une valeur hors de son énumération. L'équipe dit qui a raison.

## Workflow

Plusieurs appels qui s'enchaînent, comme ouvrir un dossier puis décider. API Foundry les décrit avec le standard
Arazzo.

## Et ensuite

- [Démarrage rapide](../tutorials/quickstart.md) : voir ces mots à l'écran.
- [D'où vient une valeur](../explanations/where-a-value-comes-from.md) : comprendre l'ordre des origines.
