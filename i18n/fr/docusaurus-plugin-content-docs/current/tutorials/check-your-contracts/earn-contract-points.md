---
title: "Gagner les points d'un contrat"
description: "Faire passer un contrat de 56 % à 100 % pour les agents qui l'appellent, en trois corrections, et lire ce que chacune apporte."
sidebar_position: 2
---

# Gagner les points d'un contrat

Faites passer un contrat de « Base » à « Agentic native » en trois corrections, et voyez les points que chacune apporte.

API Foundry compte si un contrat est facile à utiliser, une fois pour un agent d'IA et une fois pour une personne. Vous
partez d'Order API, déjà présente dans l'exemple. Vous corrigez ce que la page demande, puis vous relisez les points.

![Order API passe de 56 % à 73 %, 88 %, puis 100 % pour les agents, et la page dit pourquoi la note a bougé](../../../../../../static/img/fr/contract-points.gif)

> **Avant de commencer**
>
> - L'exemple tourne : [Démarrage rapide](../quickstart.md).

## 1. Lire les points

1. Ouvrez http://localhost:8084. Déconnectez-vous si vous êtes encore `karim`, puis connectez-vous en tant que `nadia`,
   mot de passe `nadia-password`. Son équipe, `payments-team`, possède Order API.
2. Ouvrez **Catalogue**. La carte d'**Order API** affiche « Agents Base · 56 % » et « Humains Prête · 76 % ».
3. Cliquez sur **Opérations** sur cette carte, puis ouvrez l'onglet **Qualité**.

La page donne les deux totaux, puis **À corriger en premier** : la correction qui rapporte le plus. **Où sont les points** vient
ensuite, avec une barre pour les agents et une pour les humains dans chaque famille de critères.

![Order API a 65 points sur 115 pour les agents et 80 sur 105 pour les humains ; décrire 7 champs apporterait 15 points à chacun](../../../../../../static/img/fr/points-start.png)

## 2. Dire ce que veulent dire les champs

Sous **À corriger en premier**, cliquez sur **Décrire 7 champs ou paramètres**. Son critère s'ouvre dans sa famille, plus bas :
pourquoi il compte, quoi faire et où dans le contrat.

![Le critère « Champs et paramètres décrits », ouvert : 0 point sur 15, 7 champs à décrire et les cinq premiers](../../../../../../static/img/fr/points-criterion.png)

Un agent choisit la valeur d'un champ d'après sa description, et une personne interroge votre équipe quand il n'y en a pas.

La version 1.4 les décrit tous. Elle dit aussi ce que deux textes peuvent contenir :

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

Sur la page d'Order API, ouvrez **Opérations**, puis de nouveau **Qualité** :

| | Avant | Après | Ce qui a apporté les points |
| --- | --- | --- | --- |
| Agents | 65 / 115, Base | 85 / 115, Presque prête | 15 pour les descriptions, 5 pour les valeurs permises |
| Humains | 80 / 105, Prête | 95 / 105, Exemplaire | 15 pour les descriptions |

![Order API 1.4 a 85 points sur 115 pour les agents et 95 sur 105 pour les humains](../../../../../../static/img/fr/points-described.png)

Le haut de la page affiche encore `v1.3` : le catalogue relit Microcks toutes les dix minutes, mais les points sont déjà
ceux de la version que vous venez d'importer, comme le dit la ligne sous les totaux.

## 3. Laisser un agent se rattraper

Un agent réessaie quand un appel échoue. Sans clé, il peut créer la commande deux fois ; sans erreur stable, il ne sait pas
quoi corriger. La version 1.5 ajoute trois choses à `POST /orders` :

| Ajout | Ce que cela change |
| --- | --- |
| Un en-tête `Idempotency-Key` | La même commande envoyée deux fois n'est créée qu'une fois |
| Des erreurs en `application/problem+json` | La raison est toujours dans le même champ |
| Une réponse 429 avec `Retry-After` | L'agent sait qu'il doit attendre, et combien de temps |

```sh
curl -fsSLO https://raw.githubusercontent.com/SebastienDegodez/api-foundry.io/main/static/samples/order-api-1.5.yaml
curl -F "file=@order-api-1.5.yaml" "http://localhost:8585/api/artifact/upload?mainArtifact=true"
```

Ouvrez **Opérations**, puis **Qualité**. Les agents passent de 85 à 102 points sur 115 : **Prête · 88 %**. Les humains
restent à 95 : rien ici n'aide davantage un lecteur.

## 4. Dire où appeler, et avec quel jeton

Le contrat ne donne encore ni adresse ni moyen de se connecter. La version 1.6 ajoute les deux, avec un contact :

```yaml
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

Ouvrez **Opérations**, puis **Qualité**. Les agents atteignent **125 / 125, Agentic native**, et les humains **105 / 105,
Exemplaire**.

Le total des agents est passé de 115 à 125. Maintenant que le contrat déclare une adresse et une authentification, il y a
quelque chose à juger : la connexion est-elle chiffrée, et l'authentification est-elle sûre ?

## 5. Lire pourquoi la note a bougé

En bas de la note, ouvrez **Pourquoi la note a bougé**. La liste garde une ligne pour chaque changement. Cliquez sur une ligne
pour lire les points avant et après, et les critères en cause.

![Trois lignes ouvertes, une pour chaque version : 1.6, 1.5 et 1.4, chacune avec ses critères et ses points](../../../../../../static/img/fr/points-moves.png)

Un contrat qui se dégrade perd ses points de la même façon, tout de suite, et la ligne nomme ce qu'il a perdu.

## 6. Voir ce qui est compté à part

Sous la note, **Avec Foundry et Microcks : +5** a son propre total. Order API a une équipe propriétaire, et c'est tout :
Microcks n'a aucun exemple pour faire répondre un mock, et personne n'en a relu.

![Order API gagne 5 points sur 40 avec Foundry et Microcks : son équipe propriétaire est connue, les quatre autres besoins n'apportent encore rien](../../../../../../static/img/fr/points-contribution.png)

Les exemples écrits dans le contrat comptent dans ses propres points. Ce besoin compte ceux avec lesquels Microcks peut répondre.

Une fois que le catalogue a lu les nouvelles versions, un sixième besoin rejoint le tableau : les changements depuis la version
précédente. Le total est alors sur 45.

Ce total ne change jamais les points du contrat. Il montre à votre équipe ce qu'il reste à activer.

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
