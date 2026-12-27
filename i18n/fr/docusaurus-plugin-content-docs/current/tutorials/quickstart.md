---
title: "Démarrage rapide"
description: "Lancer API Foundry sur votre poste, se connecter et auditer un premier contrat."
sidebar_position: 1
---

# Démarrage rapide

Lancez API Foundry sur votre poste et auditez un premier contrat.

![De la vue d'ensemble aux constats d'un premier audit](../../../../../static/img/fr/quickstart.gif)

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

Ouvrez http://localhost:8084 et connectez-vous avec `karim`, mot de passe `karim-password`. Vous arrivez sur la
**Vue d'ensemble** de son équipe, `claims-team`. Si la page est en anglais, choisissez **FR** en haut à droite.

Le menu suit le travail d'une équipe :

| Groupe | Ce qu'on y fait |
| --- | --- |
| **Portail** | Parcourir les API de l'entreprise |
| **Construire** | Générer des exemples, les relire, construire des workflows |
| **Vérifier** | Comparer les contrats au trafic, les auditer |
| **Configurer** | Connecter les sources, partager les valeurs et les réglages de l'équipe |

## 3. Auditer un contrat

L'exemple a importé quelques contrats dans Microcks. Ouvrez **Audit** et cliquez sur **Lancer l'audit**. Les constats de Claims
API, l'un des deux contrats de l'équipe, s'ouvrent sous la liste.

![L'écran Audit : Claims API n'a aucune erreur et trois avertissements](../../../../../static/img/fr/start-audit.png)

Claims API n'a aucune erreur et trois avertissements : clore un sinistre ne déclare ni son 400 ni son 404, et aucune
opération n'a d'exemple. Chaque constat dit pourquoi il compte et nomme la règle qui l'a trouvé. Rien n'a été changé.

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
