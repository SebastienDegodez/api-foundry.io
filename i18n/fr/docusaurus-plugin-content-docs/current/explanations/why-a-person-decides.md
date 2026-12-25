---
title: "Pourquoi une personne décide toujours"
description: "Pourquoi API Foundry propose sans jamais imposer, ce qu'une équipe peut automatiser, et où Microcks prend le relais."
sidebar_position: 3
---

# Pourquoi une personne décide toujours

API Foundry pourrait écrire directement dans vos dépôts. Il propose, et il attend.

## Un exemple devient une référence

Une fois dans Microcks, un exemple est servi à tous les consommateurs de l'API, et des tests s'écrivent contre lui. Un
mauvais exemple se propage. Le relire avant son départ coûte une minute. Le découvrir plus tard, dans le code d'une
autre équipe, coûte bien plus.

Tout part donc de la même façon : une proposition, une revue, une différence à lire, puis une pull request ou un ZIP.
Chaque décision garde son auteur.

## D'abord le déterministe

Des algorithmes nommés font les propositions : limites d'un champ, groupes de valeurs équivalentes, transitions entre
états. Ils sont versionnés et donnent deux fois le même résultat. Quand vous demandez « pourquoi cet exemple ? », il y a
une réponse.

Une IA ne peut pas l'offrir. Elle est donc facultative, limitée aux trous que laissent les algorithmes, et ses exemples
vont dans un fichier à part, marqué à relire.

## La confiance se donne, explicitement

Une équipe qui relit chaque semaine les mêmes bons exemples peut laisser API Foundry accepter ceux qui dépassent un
seuil, et même merger leur pull request. Les deux sont désactivés par défaut, écrits dans la configuration de l'équipe,
et journalisés. Un exemple touché par l'IA attend toujours une personne.

## À côté de Microcks, jamais à sa place

API Foundry prépare les données. Microcks sert les simulations et teste les implémentations. C'est pourquoi aucun code
de sortie de `foundry` ne vous dit qu'un service respecte son contrat : ce verdict appartient à Microcks.

## Voir aussi

- [D'où vient une valeur](where-a-value-comes-from.md)
- [Dossier d'équipe `.foundry/`](../references/team-folder.md) : `autoAccept`, `autoMerge`, `confidenceThreshold`
- [Ligne de commande](../references/cli.md)
