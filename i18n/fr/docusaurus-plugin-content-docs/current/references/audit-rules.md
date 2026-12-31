---
title: "Règles d'audit"
description: "Les règles de l'audit des contrats, leur niveau par défaut et le fichier qui les change."
sidebar_position: 3
---

# Règles d'audit

L'audit lit un contrat et ne le change jamais. Le même contrat et le même jeu de règles donnent les mêmes constats.
Pourquoi les règles ne font que signaler : [Pourquoi une personne décide toujours](../explanations/why-a-person-decides.md).

## Règles intégrées

Toujours actives. Ensemble, elles forment le jeu de règles `foundry v1`.

| Règle | Niveau | Trouve |
| --- | --- | --- |
| `audit.references` | error | Un `$ref` vers quelque chose que le document ne déclare pas |
| `audit.error-responses` | error | Une opération sans aucune réponse 4xx |
| `audit.expected-errors` | warning | Un 400, 401, 403 ou 404 que l'opération devrait déclarer, vu son corps, sa sécurité ou son chemin |
| `audit.examples` | warning | Des opérations dont les réponses n'ont pas d'exemple |
| `audit.naming` | warning | Les mêmes mots écrits autrement, comme `orderId` et `order_id` |

## Règles de sécurité

Inspirées de l'OWASP API Security Top 10. Inactives tant que l'équipe n'active pas le jeu `security`.

| Règle | Catégorie | Niveau | Trouve |
| --- | --- | --- | --- |
| `security.object-identifiers` | API1:2023 | warning | Un identifiant numérique dans le chemin |
| `security.authentication` | API2:2023 | error | Une opération qu'aucun schéma de sécurité ne couvre ; `security: []` la déclare publique |
| `security.open-schemas` | API3:2023 | warning | Un schéma ouvert à toute propriété |
| `security.unbounded-inputs` | API4:2023 | warning | Des chaînes et des tableaux sans limite dans une requête |
| `security.forbidden-responses` | API5:2023 | warning | Une opération sécurisée sans 403 |
| `security.rate-limits` | API6:2023 | warning | Une opération qui change l'état sans 429 |
| `security.url-inputs` | API7:2023 | warning | Un champ de requête qui prend une URL |
| `security.transport` | API8:2023 | error | Un serveur en HTTP simple, hors poste local |
| `security.server-inventory` | API9:2023 | warning | Un serveur sans description |
| `security.remote-references` | API10:2023 | warning | Un `$ref` récupéré en HTTP simple |

Chaque constat nomme sa catégorie et son endroit dans le contrat :

![Dix constats sur un contrat, un pour chaque catégorie de API1:2023 à API10:2023](../../../../../static/img/fr/security-findings.png)

Ce que ces règles laissent passer :

| Limite | Conséquence |
| --- | --- |
| Elles lisent le contrat et n'appellent jamais l'API | Un 403 déclaré ne prouve pas que le code refuse quelqu'un |
| `unbounded-inputs` et `url-inputs` ne suivent un `$ref` qu'à l'intérieur du document | Elles ratent un corps de requête décrit dans un autre fichier |
| `unbounded-inputs` et `url-inputs` sautent une propriété `readOnly: true` et ce qu'elle contient | Elles ne vérifient pas que le serveur ignore celle qu'un appelant envoie quand même |
| `url-inputs` lit les noms : `url`, `uri`, `callback`, `webhook` ou `redirect` en dernier mot | Elle rate une adresse nommée `target` |
| Aucun constat de sécurité n'est corrigé pour vous | Vous changez le contrat, puis relancez l'audit |

## `.foundry/rules/audit.yaml`

```yaml
version: 3
sets:
  - security
levels:
  audit.error-responses: warning
  audit.naming: disabled
```

| Clé | Valeurs | Défaut |
| --- | --- | --- |
| `version` | Un entier à partir de `1` ; le jeu de règles s'appelle `<espace d'équipe> v<version>` | `1` |
| `sets` | `security` | aucun |
| `levels.<rule>` | `error`, `warning`, `disabled` | le niveau ci-dessus |

Un nom inconnu est refusé, jamais ignoré. L'écran **Qualité** applique ce fichier, et `foundry audit` aussi avec
`--team-space`.

## Voir aussi

- [Trouver les risques de sécurité d'un contrat](../tutorials/check-your-contracts/find-security-risks.md) : corriger les dix
  constats sur l'exemple.
- [Auditer un contrat dans une pipeline](../guides/automation/audit-a-contract.md) : faire échouer un build sur une erreur.
- [Ligne de commande](cli.md) : chercher les options de `foundry audit`.
