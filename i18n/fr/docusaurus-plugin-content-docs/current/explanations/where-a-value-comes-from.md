---
title: "D'où vient une valeur"
description: "Pourquoi API Foundry classe les sources d'une valeur, et ce qu'apportent la graine et le score de confiance."
sidebar_position: 1
---

# D'où vient une valeur

Un exemple vaut ce que valent ses valeurs. `"string"` dans chaque champ est valide, et n'apprend rien. API Foundry
cherche la valeur la plus parlante qu'il peut trouver, et vous dit toujours où il l'a trouvée.

## Un ordre, du plus au moins certain

Pour chaque champ, la première source qui a une réponse gagne :

```mermaid
flowchart LR
  A[Contrat] --> B[Scénarios Gherkin] --> C[Dictionnaire de l'équipe] --> D[Mémoire de l'équipe] --> E[Générateurs] --> F[IA, si permise]
```

Le contrat passe en premier car c'est ce que les équipes ont convenu. Quand il énumère les types d'un sinistre, un
scénario ne peut pas en inventer un autre. La feature du [tutoriel des sinistres](../tutorials/build-examples/examples-from-a-feature.md)
ne donne pas le type pour cette raison.

Vient ensuite ce que des personnes ont écrit : les scénarios de l'équipe, ses dictionnaires, les valeurs qu'elle a
corrigées en revue. Les générateurs arrivent après. Ils savent à quoi ressemble un IBAN ou un email, mais ne connaissent
pas votre métier.

L'IA est la dernière, et désactivée par défaut. Elle ne comble qu'un trou que rien d'autre ne pouvait combler.

## Certaines valeurs restent vides

Parfois, aucune source ne sait. API Foundry pourrait écrire une valeur plausible, mais un lecteur la prendrait pour un
fait. Il laisse la valeur de côté et le dit à la personne qui relit. Seuls quelques cas sont déduits, car le contrat
laisse peu de doute : un booléen, un code d'erreur, un identifiant numéroté. Même ceux-là sont marqués à relire.

## La même entrée donne le même résultat

Les valeurs générées ont l'air aléatoires, mais elles sont tirées de la graine de l'équipe. Le même contrat, les mêmes
dictionnaires et la même graine donnent les mêmes fichiers. Une pull request ne montre donc que ce qui a vraiment
changé, et une pipeline peut tourner chaque jour sans bruit.

## Un score, pour savoir où regarder

Chaque origine a un poids : fort pour le contrat, faible pour l'IA. La moyenne donne le score de confiance de l'exemple.
Il ne dit pas qu'un exemple est juste. Il dit où porter votre attention en premier.

## Voir aussi

- [Algorithmes et origines des valeurs](../references/algorithms-and-origins.md) : les poids
- [Utiliser les valeurs de votre équipe](../guides/team/use-team-values.md)
- [Pourquoi une personne décide toujours](why-a-person-decides.md)
