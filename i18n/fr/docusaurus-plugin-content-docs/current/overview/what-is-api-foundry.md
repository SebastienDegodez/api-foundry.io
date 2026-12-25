---
title: "Qu'est-ce qu'API Foundry ?"
description: "Le problème que résout API Foundry, ce qu'il fait pour chaque rôle et sa place à côté de Microcks."
sidebar_position: 1
---

# Qu'est-ce qu'API Foundry ?

Microcks transforme les exemples d'une API en simulations et en tests. Encore faut-il écrire ces exemples. À la main,
c'est long, rarement complet, et périmé dès que le contrat ou le service change.

API Foundry **les fabrique pour vous** à partir de ce que vous avez déjà, vous dit d'où vient chaque valeur, et attend
votre décision.

![La vue d'ensemble d'une équipe : ce qui attend une décision, les contrats, et les écarts entre contrats et trafic](../../../../../static/img/en/start-overview.png)

## Comment ça marche

```mermaid
flowchart LR
  C[Contrats OpenAPI] --> F
  G[Scénarios Gherkin] --> F
  T[Trafic hors production] --> F
  F[API Foundry<br/>propose] --> R{Vous décidez}
  R -->|pull request ou ZIP| M[(Microcks<br/>simule et teste)]
```

## Pour qui ?

**Les responsables d'API**

- Obtenir le contrat d'un service que personne n'a documenté, à partir de son trafic.
- Voir où un contrat et le vrai service divergent, et trancher qui a raison.
- Auditer les contrats avec des règles expliquées, et recevoir une correction minimale.

**Les développeurs**

- Commencer avec des simulations réalistes, sans écrire un exemple.
- Garder les exemples à jour depuis la pipeline, avec `foundry generate`.

**Les testeurs et les analystes métier**

- Transformer les scénarios Gherkin que vous écrivez déjà en exemples de l'API.
- Couvrir les limites, les cas d'erreur et les états avec des techniques de test nommées.
- Mettre vos propres valeurs métier dans un dictionnaire.

## Ce que ce n'est pas

- **Pas un remplaçant de Microcks.** API Foundry prépare les données, Microcks sert les simulations et teste les
  services.
- **Pas une IA qui écrit vos contrats.** Des algorithmes versionnés font les propositions. L'IA est facultative, et
  désactivée par défaut.
- **Pas un outil de production.** Il n'observe que des environnements de test.

## Et ensuite

- [Les notions principales](main-concepts.md)
- [Premiers pas](../tutorials/getting-started.md) : le lancer sur votre poste
