---
title: "Ce que jugent les points d'un contrat"
description: "Pourquoi il y a deux totaux, en quoi les points diffèrent de l'audit, et quand un statut monte ou descend."
sidebar_position: 4
---

# Ce que jugent les points d'un contrat

Les points répondent à une question : peut-on appeler cette API avec son seul contrat ? Ils informent et aident à améliorer.
Ils ne bloquent ni pull request ni pipeline.

## Deux lecteurs, deux totaux

Une personne regarde un exemple, comprend, et complète ce qui manque. Un agent devine moins bien. Il lit les descriptions pour
choisir une opération et ses valeurs, il réessaie quand un appel échoue, et il suit un format plutôt qu'une phrase.

Un contrat a donc deux totaux. Une clé d'idempotence compte pour l'agent qui réessaie, un chemin sans verbe compte pour la
personne qui le lit, et un champ décrit compte pour les deux.

## Des points, pas un audit

| | Points du contrat | Audit |
| --- | --- | --- |
| Question | Ce contrat est-il facile à utiliser ? | Quelles règles ce contrat enfreint-il ? |
| Règles | Une seule grille, la même pour toutes les API | Les règles choisies par votre équipe |
| Résultat | Deux totaux et deux statuts | Une liste de constats, avec leur endroit |
| Peut arrêter une pipeline | Non | Oui, avec `foundry audit` |

Aucun ne lit le résultat de l'autre. Un contrat peut avoir peu de constats et peu de points : il n'enfreint rien, et il dit peu
de choses.

Une seule grille pour tous est un choix. Deux API du catalogue ne se comparent que si personne ne change ce qui est compté.

## Chaque critère a une raison

Un critère est dans la grille parce qu'une norme le définit, ou parce qu'une étude a mesuré son effet. La
[référence](../references/contract-points.md) relie chacun à sa preuve. Ce qui repose sur une simple habitude pèse
peu : 2 points, quand un critère prouvé en vaut 5 ou plus.

Les études sur les agents sont récentes et souvent petites. Elles disent où regarder. Elles ne promettent pas un taux de
réussite. Et la répartition des points entre les critères reste notre choix : aucune étude ne les compare tous.

## Ce qui entoure le contrat est compté à part

Un mock à essayer, des exemples relus par une personne, un contrat comparé au trafic réel : tout cela aide celui qui appelle, et
rien n'en est écrit dans le contrat. API Foundry le compte dans un autre total, **Avec Foundry et Microcks**.

Mélanger les deux cacherait la question. Un contrat pauvre semblerait prêt parce que son mock répond, et deux contrats égaux
auraient des points différents à cause des outils qui les entourent. Séparés, un total dit quoi écrire, l'autre quoi activer.

## Quand le statut monte ou descend

| Ce qui arrive | Les points | Le statut |
| --- | --- | --- |
| Le contrat s'améliore | Montent tout de suite | Monte tout de suite |
| Le contrat se dégrade | Descendent tout de suite | Descend tout de suite |
| La grille demande plus | Recomptés tout de suite | Attend trente jours, marqué « à confirmer » |
| Le contrat se dégrade pendant ces trente jours | Descendent tout de suite | Descend tout de suite |

Une équipe maîtrise son contrat, pas la grille. C'est pourquoi un changement de la grille laisse le temps de suivre, et pas un
changement du contrat. Dans les deux cas, la page donne la cause.

La grille est encore jeune : une nouvelle version peut ajouter un critère ou en changer un. **Pourquoi la note a bougé** nomme alors
la grille, pas votre contrat.

## Ce qu'une machine ne voit pas

Chaque vérification est une lecture du document, sans IA. Le même contrat obtient deux fois les mêmes points, et chacun peut les
vérifier à la main.

Le prix est une limite : les points voient qu'une description existe, pas qu'elle est claire. Un champ décrit par « l'id »
gagne autant qu'un champ bien expliqué. Savoir si le service fait ce que dit son contrat est une autre question, à laquelle
répondent les tests de Microcks.

## Voir aussi

- [Points d'un contrat](../references/contract-points.md) : chercher chaque critère, sa preuve et sa vérification.
- [Gagner les points d'un contrat](../tutorials/check-your-contracts/earn-contract-points.md) : corriger un contrat sur
  l'exemple.
- [Règles d'audit](../references/audit-rules.md) : chercher ce que chaque règle trouve.
