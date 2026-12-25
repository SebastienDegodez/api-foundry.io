---
title: "Premiers pas"
description: "Lancer API Foundry sur votre poste, se connecter et auditer un premier contrat en quelques minutes."
sidebar_position: 1
---

# Premiers pas

Dans ce tutoriel, vous lancez API Foundry sur votre poste, vous le visitez, puis vous lui faites lire un premier
contrat.

> **Avant de commencer**
>
> - **Docker**, démarré ;
> - **Git**, **curl** et **jq**.

## 1. Démarrer l'exemple

Clonez le dépôt :

```sh
git clone https://github.com/SebastienDegodez/api-foundry.git
cd api-foundry
```

Démarrez API Foundry, avec Keycloak pour la connexion et Microcks pour les contrats :

```sh
docker compose -p foundry-sample -f samples/docker-compose/compose.yaml up -d --build --wait
```

La première construction prend quelques minutes. ☕ La commande se termine quand tout répond.

## 2. Se connecter

Ouvrez http://localhost:8084. La page de connexion apparaît. Entrez `karim`, mot de passe `karim-password`.

Vous arrivez sur la **Vue d'ensemble** de `claims-team`, l'équipe de Karim. Le menu de gauche suit le travail d'une
équipe :

| Groupe | Ce qu'on y fait |
| --- | --- |
| **Portail** | Parcourir les API de l'entreprise |
| **Construire** | Générer des exemples, les relire, construire des workflows |
| **Vérifier** | Comparer les contrats au trafic, les auditer |
| **Configurer** | Connecter les sources, partager les valeurs et les réglages de l'équipe |

![La vue d'ensemble de claims-team : rien n'attend encore de décision, sept contrats viennent de Microcks](../../../../../static/img/start-overview.png)

> 💡 **La page est en anglais ?** Choisissez **FR** en haut à droite. Les captures de cette documentation montrent la
> page en anglais.

## 3. Auditer un premier contrat

L'exemple a déjà importé quelques contrats dans Microcks. L'un d'eux, Claims API, décrit comment déclarer, lire et
clore un sinistre. Voyons ce qu'API Foundry en pense.

1. Ouvrez **Audit**.
2. Cliquez sur **Lancer l'audit**.
3. Sur la ligne de Claims API, cliquez sur **Ouvrir**.

![L'écran Audit : sept contrats, sans erreur et avec trois avertissements pour Claims API](../../../../../static/img/start-audit.png)

Vous ne voyez aucune erreur, mais trois avertissements :

- clore un sinistre peut échouer avec un 400 ou un 404, et le contrat ne déclare ni l'un ni l'autre ;
- aucune opération n'a d'exemple.

Sous chaque constat, API Foundry dit pourquoi il compte et nomme la règle qui l'a trouvé. Il n'a rien changé : il
propose, vous décidez.

> 💡 **Perdu dans la page ?** Cliquez sur **Tutoriel** dans la barre du haut : une visite guidée montre chaque partie de
> l'écran.

🎉 API Foundry tourne, et vous avez lu votre premier audit.

## Et ensuite

- [Un contrat depuis le trafic](discover-your-apis/contract-from-traffic.md), le tutoriel suivant.
- [Des exemples depuis une feature](build-examples/examples-from-a-feature.md), pour donner à Claims API les exemples qui
  lui manquent.
- [Les notions principales](../overview/main-concepts.md), pour mettre des mots sur ce que vous avez vu.

## Arrêter l'exemple

Gardez-le pour les tutoriels suivants. Pour l'arrêter et oublier ses données :

```sh
docker compose -p foundry-sample -f samples/docker-compose/compose.yaml --profile demo --profile insurance down -v
```
