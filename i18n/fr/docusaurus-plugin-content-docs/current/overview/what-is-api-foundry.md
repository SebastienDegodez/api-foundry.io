---
title: "Qu'est-ce qu'API Foundry ?"
description: "Ce que produit API Foundry, comment il marche, et ce que chaque rôle y gagne."
sidebar_position: 1
---

# Qu'est-ce qu'API Foundry ?

API Foundry fabrique les contrats et les exemples de vos API à partir de ce que vous avez déjà, et attend votre revue.

Microcks transforme des exemples en mocks et en tests. Les écrire à la main est long, et ils sont périmés dès que le
contrat ou le service change. API Foundry les écrit pour vous, et vous dit d'où vient chaque valeur.

![La vue d'ensemble d'une équipe : ce qui attend une décision, les contrats, et les écarts entre contrats et trafic](../../../../../static/img/fr/start-overview.png)

## Comment ça marche

```mermaid
flowchart LR
  C[Contrats OpenAPI] --> F
  G[Scénarios Gherkin] --> F
  T[Trafic hors production] --> F
  F[API Foundry<br/>propose] --> R{Vous décidez}
  R -->|pull request ou ZIP| M[(Microcks<br/>simule et teste)]
```

## Ce qu'il sait faire

| Capacité | Vous obtenez |
| --- | --- |
| **Contrats depuis le trafic** | Le document OpenAPI d'un service que personne n'a documenté |
| **Contrat vs trafic** | Les écarts entre un contrat et son service, et une mise à jour minimale |
| **Workflows** | Le document Arazzo d'un parcours trouvé dans les appels |
| **Exemples** | Des requêtes et des réponses pour Microcks, depuis les contrats, les scénarios et le trafic |
| **Audit** | Des constats expliqués sur un contrat, et une correction |
| **Portail** | Une page par API, pour les développeurs et pour les agents |
| **Clients** | Du code typé pour appeler une API, généré depuis son contrat |

## Qui s'en sert

| Rôle | Ce qui change |
| --- | --- |
| **Responsables d'API** | Voir où un contrat et le vrai service divergent, et trancher qui a raison |
| **Développeurs** | Commencer avec un mock réaliste, sans écrire un exemple |
| **Testeurs et analystes** | Transformer des scénarios Gherkin existants en exemples, avec leurs propres valeurs métier |

## Ce que ce n'est pas

- **Pas un remplaçant de Microcks.** API Foundry prépare les données. Microcks sert les mocks et teste les services.
- **Pas une IA qui écrit vos contrats.** Des algorithmes versionnés font les propositions. L'IA est facultative, et
  désactivée par défaut.
- **Pas un outil de production.** Il n'observe que des environnements de test.

## Et ensuite

- [Démarrage rapide](../tutorials/quickstart.md) : le lancer sur votre poste.
- [Les notions principales](main-concepts.md) : apprendre les mots des autres pages.
