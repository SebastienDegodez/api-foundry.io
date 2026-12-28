---
title: "Lire une API et l'essayer"
description: "Trouver une API dans le portail, lire une opération, appeler son mock et la confier à un agent IA."
sidebar_position: 1
---

# Lire une API et l'essayer

Trouvez une API dans le portail, comprenez-la, et obtenez une première réponse sans écrire de code.

Vous développez une application. Il vous faut l'API Underwriting cases, et vous ne l'avez jamais vue. Le portail vous donne
une page avec ses opérations, ses exemples relus et son mock.

![Trouver une API, lire une opération, l'essayer sur le mock et copier son contexte](../../../../../../static/img/fr/read-and-try.gif)

> **Avant de commencer**
>
> - L'exemple tourne : [Démarrage rapide](../quickstart.md), étape 1.

## 1. Trouver l'API

1. Ouvrez http://localhost:8084 et connectez-vous avec `karim`, mot de passe `karim-password`.
2. Ouvrez **Catalogue**.

![Le catalogue : une carte par API, avec son nom, son type, son équipe et sa version](../../../../../../static/img/fr/portal-catalogue.png)

Chaque carte dit de quelle API il s'agit : son nom, son type, son équipe et sa version. Vos cartes peuvent différer un peu,
selon les tutoriels que vous avez déjà faits. Une carte n'a qu'une alerte, « changement cassant », quand une version proposée
casse un consommateur.

Le reste se consulte à la demande. **Qualité**, en haut, compare la note, les exemples et l'audit des API.

Cliquez sur la carte `Underwriting cases`.

## 2. Lire une opération

Cliquez sur `POST /underwriting-cases`.

![La page de l'opération : les champs de la requête avec leurs règles, un exemple relu, l'adresse du mock](../../../../../../static/img/fr/portal-operation.png)

Vous voyez :

- **Champs de la requête** : chaque champ avec sa règle. `siren` a neuf chiffres, `product` accepte une seule valeur ;
- **Exemples relus et livrés** : une requête et sa réponse, avec le nom de la personne qui les a relues ;
- à droite, la fiche de l'API et l'adresse de son mock.

Personne n'écrit cette page à la main : elle vient du contrat et de ce que l'équipe a livré.

## 3. L'essayer sur le mock

1. À droite, cliquez sur **Essayer**. Le panneau **Essayer sur le mock** s'ouvre, avec l'exemple `atelier-durand`.
2. Dans le panneau, cliquez sur **Essayer**.

![Essayer sur le mock : la requête de l'exemple, et la réponse 202 du mock](../../../../../../static/img/fr/portal-try.png)

Le mock répond 202, avec le dossier `UW-1002`. Vous n'avez appelé aucun vrai système, et vous savez à quoi vous attendre
de celui-ci.

## 4. La donner à votre agent

Cliquez sur **Copier le contexte pour un agent**, puis collez-le dans un éditeur de texte. Vous obtenez l'opération, ses
règles, ses exemples et l'adresse de son mock, en Markdown : ce qu'il faut à un agent IA pour écrire un appel juste.

Cliquez ensuite sur **Pour les agents**, en haut, et ouvrez **Index du catalogue pour les agents (llms.txt)**. Il liste les
API publiques, pour un agent qui en cherche une par lui-même. Les API de l'exemple sont internes : sa liste est vide.

## Et ensuite

- [Générer le client d'une API](generate-a-client.md) : obtenir du code typé pour cette API.
- [Des exemples depuis une feature](../build-examples/examples-from-a-feature.md) : voir comment une équipe fabrique les
  exemples que vous venez de lire.

Pour rejouer ce tutoriel avec un script qui vérifie chaque étape, lancez :

```sh
GUIDE_LANG=fr bash samples/docker-compose/walkthroughs/3-document-your-apis/1-read-and-try/play.sh
```
