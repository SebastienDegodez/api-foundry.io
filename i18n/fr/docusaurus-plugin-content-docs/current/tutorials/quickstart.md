---
title: "Démarrage rapide"
description: "Lancer API Foundry sur votre poste, se connecter et auditer un premier contrat."
sidebar_position: 1
---

# Démarrage rapide

Lancez API Foundry sur votre poste et auditez un premier contrat.

![Du catalogue aux constats d'un premier audit](../../../../../static/img/fr/quickstart.gif)

Il vous faut **Docker** démarré, **Git**, **curl** et **jq**. L'exemple apporte ses contrats, ses utilisateurs et son
serveur de mocks : il n'y a rien à configurer.

## 1. Démarrer l'exemple

Clonez le dépôt, puis démarrez API Foundry avec Keycloak et Microcks :

```sh
git clone https://github.com/SebastienDegodez/api-foundry.git
cd api-foundry
docker compose -p foundry-sample -f samples/docker-compose/compose.yaml up -d --build --wait
```

La première construction prend quelques minutes. La commande se termine quand tout répond.

## 2. Se connecter

Ouvrez http://localhost:8084 et connectez-vous avec `karim`, mot de passe `karim-password`. Vous arrivez sur le
**Catalogue**, les API de toute l'entreprise. Si la page est en anglais, cliquez sur vos initiales, en haut à droite, puis sur
**Français**.

Le menu de gauche est le travail de son équipe, `claims-team` :

| Entrée | Ce qu'on y fait |
| --- | --- |
| **Vue d'ensemble** | Lire ce qui attend l'équipe |
| **Qualité** | Auditer les contrats, les comparer au trafic, lire chaque constat |
| **Exemples** | Générer des exemples, puis les relire |
| **Workflows** | Construire des workflows Arazzo |
| **Réglages** | Connecter les sources, partager les valeurs, les règles et les droits de l'équipe |

En haut, choisissez votre équipe, revenez au **Catalogue** ou cliquez sur **Connecter un agent**.

## 3. Auditer un contrat

L'exemple a importé quelques contrats dans Microcks. Ouvrez **Qualité** et cliquez sur **Lancer l'audit**. Les constats de
Claims API, l'un des contrats de l'équipe, s'ouvrent à côté de la liste.

![L'écran Qualité : Claims API a quinze avertissements, trois sur sa conception et douze pour les agents](../../../../../static/img/fr/start-audit.png)

Claims API n'a aucune erreur et quinze avertissements, rangés par type :

- **Conception** : clore un sinistre ne déclare ni son 400 ni son 404, et aucune opération n'a d'exemple ;
- **Agents** : ce qui manquerait à un agent IA, comme la description des champs.

Cliquez sur un constat : il dit pourquoi il compte et nomme sa règle. Cliquez sur un type, au-dessus de la liste, pour ne lire
que celui-là. Rien n'a été changé.

## 4. Arrêter l'exemple

Gardez-le pour les tutoriels suivants. Pour l'arrêter et oublier ses données :

```sh
docker compose -p foundry-sample -f samples/docker-compose/compose.yaml --profile demo --profile insurance down -v
```

## Et ensuite

- [Un contrat depuis le trafic](discover-your-apis/contract-from-traffic.md) : documenter un service sans contrat.
- [Des exemples depuis une feature](build-examples/examples-from-a-feature.md) : donner à Claims API les exemples qui lui
  manquent.
- [Lire une API et l'essayer](document-your-apis/read-and-try.md) : trouver une API dans le portail et appeler son mock.
- [Trouver les risques de sécurité d'un contrat](check-your-contracts/find-security-risks.md) : auditer un contrat qui a dix
  problèmes de sécurité.
- [Les notions principales](../overview/main-concepts.md) : mettre des mots sur ce que vous avez vu.
