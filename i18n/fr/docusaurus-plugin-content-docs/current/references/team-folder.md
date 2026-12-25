---
title: "Dossier d'équipe .foundry/"
description: "Les fichiers qu'une équipe garde dans .foundry/ et les clés de config.yaml."
sidebar_position: 2
---

# Dossier d'équipe `.foundry/`

Ce qu'une équipe dit à API Foundry vit dans un dossier, versionné avec ses contrats. Pourquoi les valeurs de l'équipe
ont ce rang : [D'où vient une valeur](../explanations/where-a-value-comes-from.md).

## Fichiers

| Fichier | Contient |
| --- | --- |
| `config.yaml` | Les réglages de l'espace d'équipe (ci-dessous) |
| `dictionaries/*.csv`, `*.yaml` | Des valeurs métier, un champ par fichier |
| `dictionaries/links.yaml` | Les liens entre opérations, quand le contrat n'en déclare pas |
| `dictionaries/transitions.yaml` | Les transitions permises entre les états d'une ressource |
| `memory/` | Les valeurs apprises en revue, ajoutées par pull request |
| `mappings.yaml` | Quel service va avec quelle API, et quel scénario avec quelle opération |
| `services.yaml` | Les services que l'équipe fait tourner |
| `subscriptions.yaml` | Les API dont l'équipe suit les changements |
| `rules/audit.yaml` | Les règles d'audit de l'équipe ([Règles d'audit](audit-rules.md)) |
| `skills/` | Des consignes pour l'IA facultative |

## `config.yaml`

| Clé | Valeurs | Défaut |
| --- | --- | --- |
| `seed` | N'importe quel texte ; une génération en a besoin | aucune |
| `prLanguage` | `en`, `fr` : la langue des pull requests | `en` |
| `examples` | `complete`, ou `required-only` pour les seuls champs obligatoires | `complete` |
| `disabledAlgorithms` | Une liste parmi `equivalence.partitions`, `boundary.values`, `state.transitions` | aucun |
| `confidenceThreshold` | De `0` à `1`, deux décimales au plus | `0.80` |
| `autoAccept` | `true` accepte seul les exemples qui atteignent le seuil ; demande un `confidenceThreshold` écrit | désactivé |
| `autoMerge` | `true` merge leur pull request ; demande `autoAccept` | désactivé |
| `ai` | Le fournisseur d'IA, parmi ceux que l'administrateur a activés | aucun |
| `repositories.github`, `repositories.azure-devops` | Les dépôts où l'équipe lit ses contrats et ouvre des pull requests ; l'administrateur doit aussi les permettre | aucun |
| `sources.primary` | `git`, `microcks` : la copie d'un contrat qu'API Foundry peut proposer de changer | `git` |
| `traffic.enabled` | `false` coupe la réception | active |
| `traffic.retentionDays` | De `1` à `30` | `7` |
| `traffic.bodyAliases.request`, `.response` | Des listes d'attributs de span qui portent les corps | aucun |
| `divergences` | Comment chaque sorte d'écart est traitée (ci-dessous) | ci-dessous |

```yaml
seed: 4211
prLanguage: en
confidenceThreshold: 0.90
traffic:
  retentionDays: 7
```

### `divergences`

| Clé | Valeurs | Défaut |
| --- | --- | --- |
| `mode` | `alert-pr-on-demand`, `alert-and-pr`, `pr-only` | `alert-pr-on-demand` |
| `update` | `documented-only`, `add-new` | `documented-only` |
| `rules.<rule>` | `ignore`, `signal`, `require-decision` | `require-decision` pour une erreur, `signal` sinon |
| `apis` | Une liste de `api`, `version` et `mode`, pour les API qui diffèrent | aucune |

Les règles : `required-field-absent`, `value-outside-type`, `value-outside-enum` et `value-outside-bounds` sont des
erreurs ; `status-not-declared`, `header-not-declared` et `field-not-declared` n'en sont pas.

## `mappings.yaml`

```yaml
traffic:
  - service: orders-svc
    api: Order API
    version: "1.3"
gherkin:
  scenarios:
    - ref: features/pastry.feature#commander-une-patisserie
      operation: POST /orders
  steps:
    - pattern: "Claire commande un {name} taille {size}"
      operation: POST /orders
```

## `dictionaries/links.yaml`

```yaml
links:
  - operation: POST /orders
    target: POST /orders/{orderId}/payments
    parameters:
      orderId: $response.body#/id
```

## `dictionaries/transitions.yaml`

```yaml
transitions:
  - field: status
    from: PENDING
    to: PAID
```

## Voir aussi

- [Utiliser les valeurs de votre équipe](../guides/team/use-team-values.md)
- [Envoyer du trafic depuis un OpenTelemetry Collector](../guides/traffic/send-traffic.md)
