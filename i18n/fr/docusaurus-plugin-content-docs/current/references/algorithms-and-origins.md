---
title: "Algorithmes et origines des valeurs"
description: "Les algorithmes versionnés qui font une proposition, et le poids de chaque origine dans le score de confiance."
sidebar_position: 4
---

# Algorithmes et origines des valeurs

Chaque proposition cite l'algorithme qui l'a faite, et chaque valeur son origine. Pourquoi elles sont classées :
[D'où vient une valeur](../explanations/where-a-value-comes-from.md).

## Algorithmes

Un algorithme est cité avec sa version, comme `boundary.values v1`.

| Algorithme | Ce qu'il fait | Désactivable |
| --- | --- | --- |
| `equivalence.partitions` | Un exemple par groupe de valeurs qui se comportent pareil | oui |
| `boundary.values` | Chaque limite, et la valeur juste en dehors | oui |
| `state.transitions` | Un exemple par état d'une ressource, un workflow par chemin | oui |
| `generators.format` | Une valeur réaliste selon le format ou le nom d'un champ | non |
| `generators.required` | Un booléen, un code d'erreur ou un identifiant obligatoire que rien d'autre ne donne | non |
| `path.naming` | `/orders/C-1042` devient `/orders/{orderId}` | non |
| `schema.inference` | Un schéma depuis les corps observés ; un conflit de types est signalé | non |
| `diff.classifier` | Distingue un changement cassant d'un changement compatible | non |
| `traffic.dedup` | Un exemple candidat par cas observé | non |

## Origines et poids

Le score de confiance d'un exemple est le poids moyen de ses valeurs, arrondi à deux décimales vers le bas.

| Origine | Poids |
| --- | --- |
| Une personne, en revue | 1.00 |
| La technique de test, pour le champ qu'elle fait varier | 1.00 |
| Une expression Microcks | 1.00 |
| Le contrat | 1.00 |
| Un workflow Arazzo existant | 1.00 |
| Un scénario Gherkin | 0.90 |
| Un dictionnaire de l'équipe | 0.80 |
| La mémoire de l'équipe | 0.70 |
| Le trafic | 0.70 |
| Un générateur, ou une clé numérotée | 0.60 |
| L'IA, guidée par une skill versionnée | 0.50 |
| L'IA | 0.40 |
| Une valeur masquée, ou une origine inconnue | 0.00 |

## Notes pour la personne qui relit

| Note | Sens |
| --- | --- |
| Valeur obligatoire à compléter | Rien ne donne cette valeur obligatoire : elle est laissée de côté |
| Valeur déduite à relire | Un booléen ou un code d'erreur déduit du seul contrat |
| Valeur générique à remplacer | Un identifiant numéroté, comme `claimId-1` |

## Voir aussi

- [Dossier d'équipe `.foundry/`](team-folder.md), pour désactiver un algorithme ou régler le seuil
- [Utiliser les valeurs de votre équipe](../guides/team/use-team-values.md)
