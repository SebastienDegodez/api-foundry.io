---
title: "Augmenter les points de votre API"
description: "Trouver ce qui apporte le plus de points à un contrat, le corriger et vérifier le nouveau statut."
sidebar_position: 3
---

# Augmenter les points de votre API

Corrigez d'abord ce qui aide le plus les agents et les personnes qui appellent votre API.

## Prérequis

- Un contrat OpenAPI ou AsyncAPI, importé dans Microcks et présent dans le catalogue.
- Votre équipe possède l'API. Les autres personnes de l'entreprise lisent les totaux et le statut, pas ce qu'il faut corriger.

## 1. Lire ce qu'il faut corriger

Ouvrez l'API dans le **Catalogue**, puis l'onglet **Qualité**. **À corriger en premier** donne la correction qui rapporte le
plus : cliquez dessus pour ouvrir son critère.

**Où sont les points** va famille par famille, avec ce qu'il reste à corriger dans chacune. Ouvrez une famille pour voir ses
critères : **Acquis**, **Partiel** ou **À faire**. Ouvrez un critère pour lire pourquoi il compte, quoi faire et les endroits du
contrat.

Une correction marquée **Débloque le statut** correspond à une limite : le statut reste plus bas tant que vous ne la
corrigez pas, quels que soient les points.

**[Trop lourd pour un agent](../../references/contract-points.md#trop-lourd-pour-un-agent)** donne ce qui fait trop lire ou trop
envoyer à un agent. Cela ne coûte aucun point.

## 2. Corriger le contrat

Changez le contrat dans son dépôt, pas dans Microcks. Ces quatre corrections apportent souvent le plus de points :

| À corriger | Dans le contrat |
| --- | --- |
| Un champ sans description | `description`, sur le champ ou sur son schéma |
| Une règle écrite seulement en toutes lettres | `enum`, `pattern`, `format` ou `maxLength` |
| Un contenu sans exemple | `example` ou `examples`, accepté par le schéma |
| Une opération sans ses erreurs attendues | les réponses `400`, `401`, `403` et `404` qui s'appliquent |

Pour les exemples, **Générer les exemples**, dans leur critère, ouvre l'écran qui en propose. Des exemples gardés dans un fichier
à part pour Microcks ne comptent pas : les points ne regardent que le contrat.

## 3. Vérifier les points

Avant l'import, lisez les points de votre fichier. Rien n'est envoyé, rien n'est gardé :

```sh
foundry score mon-contrat.yaml
```

Importez ensuite le contrat dans Microcks comme d'habitude. API Foundry le note la prochaine fois que le catalogue lit Microcks,
dans les dix minutes par défaut : personne n'a besoin d'ouvrir la page. **Pourquoi la note a bougé** nomme chaque critère qui a
changé, une fois sa ligne ouverte.

## 4. Suivre plusieurs API

- Ouvrez **Qualité**, puis le type **Agents**. Il liste ce qui manque à un agent dans chaque contrat de votre équipe. **Voir la
  note** ouvre les points de l'API.
- Dans un terminal, `foundry apis` montre le statut pour les agents de chaque API, et `foundry apis --json` donne les deux.

## 5. Demander à votre agent

Connectez votre agent avec **Connecter un agent**, en haut, puis demandez-lui par exemple :

> Lis la note d'Order API et corrige son contrat, en commençant par ce qui rapporte le plus.

| Outil | Ce que lit l'agent |
| --- | --- |
| `search_apis` | Les deux statuts de chaque API trouvée, pour choisir celle qui est prête |
| `get_contract_score` | Ce que montre l'onglet **Qualité**, avec vos droits : quoi corriger, pourquoi et où si votre équipe possède l'API |
| `score_contract` | Les points d'un contrat qu'il vient de changer, avant tout import |

L'agent change le contrat dans votre dépôt, et le note jusqu'à ce qu'il ne reste rien d'utile. Vous relisez le changement, et les points bougent une fois le contrat dans Microcks.

## 6. Activer ce qui entoure le contrat

**Avec Foundry et Microcks** compte à part ce qui n'est pas écrit dans le contrat : un mock qui répond, des exemples relus, un
contrat comparé au trafic. L'équipe propriétaire y lit les points de chaque besoin, pour savoir quoi activer.

## En cas de problème

### L'API n'affiche pas de points

Elle n'a pas de contrat OpenAPI ni AsyncAPI, ou pas d'équipe propriétaire. Les points ne couvrent ni GraphQL, ni gRPC.

### Les points n'ont pas bougé après l'import

Vérifiez la version sous les totaux. La page note la version la plus récente que Microcks sert : un numéro plus ancien ne la
remplace pas.

### La page dit que la note n'est pas à jour

API Foundry n'a pas pu noter le dernier contrat, après cinq essais en une heure. Vérifiez que le contrat est valide, puis cliquez
sur **Relancer**. En attendant, la page garde la dernière note connue.

### Le statut dit « à confirmer »

La grille demande plus qu'avant. La page donne le dernier jour du statut, et ce qu'il faut pour le garder.

## Et ensuite

- [Points d'un contrat](../../references/contract-points.md) : chercher ce que chaque critère vérifie.
- [Ce que jugent les points d'un contrat](../../explanations/what-the-points-judge.md) : comprendre quand un statut monte ou
  descend.
- [Choisir les règles d'audit de votre équipe](choose-audit-rules.md) : demander plus que la grille, avec vos propres règles.
