---
title: "Gagner les points d'un contrat"
description: "Faire passer un contrat de 46 % à 92 % pour les agents qui l'appellent, en trois corrections, et lire ce que chacune apporte."
sidebar_position: 2
---

# Gagner les points d'un contrat

Faites passer un contrat de « Machine-readable » à « Agent-native » en trois corrections, et voyez les points que chacune apporte.

API Foundry compte si un contrat est facile à utiliser, une fois pour un agent d'IA et une fois pour une personne. Vous
partez d'Order API, déjà présente dans l'exemple. Vous corrigez ce que la page demande, puis vous relisez les points.

![Order API passe de 46 % à 64 %, 78 %, puis 92 % pour les agents, et la page dit pourquoi la note a bougé](../../../../../../static/img/fr/contract-points.gif)

> **Avant de commencer**
>
> - L'exemple tourne : [Démarrage rapide](../quickstart.md).

## 1. Lire les points

1. Ouvrez http://localhost:8084. Déconnectez-vous si vous êtes encore `karim`, puis connectez-vous en tant que `nadia`,
   mot de passe `nadia-password`. Son équipe, `payments-team`, possède Order API.
2. Ouvrez **Catalogue**, puis **Qualité**, en haut. La ligne d'**Order API** affiche « Machine-readable · 46 % » sous **Note
   agents** et « Presque prête · 65 % » sous **Note humains**.
3. Cliquez sur **Order API**. Sa page s'ouvre sur l'onglet **Qualité**.

La page donne les deux totaux, puis **À corriger en premier** : la correction qui rapporte le plus. **Où sont les points** vient
ensuite, avec une barre pour les agents et une pour les humains dans chaque famille de critères.

![Order API a 65 points sur 139 pour les agents et 80 sur 123 pour les humains ; décrire 7 champs apporterait 15 points à chacun](../../../../../../static/img/fr/points-start.png)

## 2. Dire ce que veulent dire les champs

Sous **À corriger en premier**, cliquez sur **Décrire 7 champs ou paramètres**. Son critère s'ouvre dans sa famille, plus bas :
pourquoi il compte, quoi faire et où dans le contrat.

![Le critère « Champs et paramètres décrits », ouvert : 0 point sur 15, 7 champs à décrire et les cinq premiers](../../../../../../static/img/fr/points-criterion.png)

Un agent choisit la valeur d'un champ d'après sa description, et une personne interroge votre équipe quand il n'y en a pas.

La version 1.4 les décrit tous, et explique l'opération au-delà de son résumé. Elle dit aussi ce que deux textes peuvent contenir :

```yaml
id:
  type: string
  pattern: "^C-[0-9]+$"
  description: The number to give to follow the order.
```

Importez-la :

```sh
curl -fsSLO https://raw.githubusercontent.com/SebastienDegodez/api-foundry.io/main/static/samples/order-api-1.4.yaml
curl -F "file=@order-api-1.4.yaml" "http://localhost:8585/api/artifact/upload?mainArtifact=true"
```

Sur cet exemple, API Foundry relit Microcks chaque minute et note ce qui a changé. Attendez une minute, puis rechargez la page
d'Order API et ouvrez **Qualité** :

| | Avant | Après | Ce qui a apporté les points |
| --- | --- | --- | --- |
| Agents | 65 / 139, Machine-readable | 90 / 139, Machine-readable | 15 pour les champs, 5 pour l'opération, 5 pour les valeurs permises |
| Humains | 80 / 123, Presque prête | 100 / 123, Prête | 15 pour les champs, 5 pour l'opération |

![Order API 1.4 a 90 points sur 139 pour les agents et 100 sur 123 pour les humains](../../../../../../static/img/fr/points-described.png)

La ligne sous la note nomme la version dont viennent les points. Pendant qu'API Foundry note une version plus récente, la page le dit.

## 3. Laisser un agent se rattraper

Un agent réessaie quand un appel échoue. Sans clé, il peut créer la commande deux fois ; sans erreur stable, il ne sait pas
quoi corriger. La version 1.5 ajoute quatre choses à `POST /orders` :

| Ajout | Ce que cela change |
| --- | --- |
| Un en-tête `Idempotency-Key` | La même commande envoyée deux fois n'est créée qu'une fois |
| Des erreurs en `application/problem+json` | La raison est toujours dans le même champ |
| Une réponse 409 | Après un doute, on sait que la commande existe déjà |
| Une réponse 429 avec `Retry-After` | L'agent sait qu'il doit attendre, et combien de temps |

```sh
curl -fsSLO https://raw.githubusercontent.com/SebastienDegodez/api-foundry.io/main/static/samples/order-api-1.5.yaml
curl -F "file=@order-api-1.5.yaml" "http://localhost:8585/api/artifact/upload?mainArtifact=true"
```

Une minute plus tard, rechargez **Qualité**. Les agents passent de 64 % à 78 %, **Agent-ready** : 115 points sur 146. Les humains gagnent
5 points, pour le 409 seulement : le reste aide un programme plus qu'un lecteur.

## 4. Dire où appeler, et avec quel jeton

Le contrat ne donne encore ni adresse ni moyen de se connecter. La version 1.6 ajoute les deux, avec un contact, et passe à
OpenAPI 3.1, dont les outils des agents lisent les schémas tels quels :

```yaml
openapi: 3.1.0
servers:
  - url: https://orders.example.com
    description: Production
security:
  - bearer: []
```

Une opération protégée peut aussi refuser un appelant : cette version déclare donc le 401.

```sh
curl -fsSLO https://raw.githubusercontent.com/SebastienDegodez/api-foundry.io/main/static/samples/order-api-1.6.yaml
curl -F "file=@order-api-1.6.yaml" "http://localhost:8585/api/artifact/upload?mainArtifact=true"
```

Une minute plus tard, rechargez **Qualité**. Les agents atteignent **145 / 156, Agent-native · 92 %**, et les humains **121 / 127,
Exemplaire · 95 %**. Ce qui reste rapporte moins : un groupe pour l'opération, un lien vers un guide, une licence.

Le total des agents est passé de 146 à 156. Maintenant que le contrat déclare une adresse et une authentification, il y a
quelque chose à juger : la connexion est-elle chiffrée, et l'authentification est-elle sûre ?

## 5. Lire pourquoi la note a bougé

En bas de la note, ouvrez **Pourquoi la note a bougé**. La liste garde une ligne pour chaque changement. Cliquez sur une ligne
pour lire les points avant et après, et les critères en cause.

![Trois lignes ouvertes, une pour chaque version : 1.6, 1.5 et 1.4, chacune avec ses critères et ses points](../../../../../../static/img/fr/points-moves.png)

Un contrat qui se dégrade perd ses points de la même façon, tout de suite, et la ligne nomme ce qu'il a perdu.

## 6. Voir ce qui est compté à part

Sous la note, **Avec Foundry et Microcks : +5** a son propre total. Order API a une équipe propriétaire, et c'est tout :
Microcks n'a aucun exemple pour faire répondre un mock, personne n'en a relu, et aucun dépôt ne dit à API Foundry ce qui a changé entre deux versions.

![Order API gagne 5 points sur 45 avec Foundry et Microcks : son équipe propriétaire est connue, les cinq autres besoins n'apportent encore rien](../../../../../../static/img/fr/points-contribution.png)

Les exemples écrits dans le contrat comptent dans ses propres points. Ce besoin compte ceux avec lesquels Microcks peut répondre.

Ce total ne change jamais les points du contrat. Il montre à votre équipe ce qu'il reste à activer.

## 7. Noter un contrat avant de l'importer

Avec la commande `foundry` ([ligne de commande](../../references/cli.md)), lisez les mêmes points depuis un fichier. Rien n'est envoyé, rien n'est gardé :

```sh
foundry score order-api-1.6.yaml
```

Elle donne les deux totaux, puis ce qu'il reste à corriger, le plus utile d'abord.

## Ce que les points ne disent pas

Les points disent qu'une description est là, pas qu'elle est juste. Ils viennent du contrat seul : API Foundry n'appelle pas
le service pour les compter.

Pour recommencer, supprimez les versions 1.4 à 1.6 d'Order API dans Microcks.

## Et ensuite

- [Augmenter les points de votre API](../../guides/team/raise-contract-points.md) : faire de même sur un contrat que vous avez
  écrit.
- [Points d'un contrat](../../references/contract-points.md) : chercher chaque critère, sa preuve et sa vérification.
- [Ce que jugent les points d'un contrat](../../explanations/what-the-points-judge.md) : comprendre pourquoi les points ne sont
  pas un audit.
