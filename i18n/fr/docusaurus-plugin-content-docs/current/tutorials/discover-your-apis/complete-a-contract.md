---
title: "Compléter un contrat existant"
description: "Comparer un contrat au trafic de son service, décider qui a raison pour chaque écart et obtenir le contrat à jour."
sidebar_position: 2
---

# Compléter un contrat existant

Remettez un contrat à jour avec son service, une décision à la fois.

Cette fois, le service de soin des plantes a un contrat, mais il a évolué sans lui. Vous comparez les deux, vous dites qui
a raison pour chaque écart, et vous téléchargez le contrat à jour.

![Trancher deux écarts entre un contrat et son trafic, puis lire la seule ligne qui change](../../../../../../static/img/fr/complete-a-contract.gif)

> **Avant de commencer**
>
> - [Un contrat depuis le trafic](contract-from-traffic.md) : vous avez vu comment le trafic arrive dans API Foundry.

## 1. Démarrer le service et son trafic

Depuis la racine du dépôt :

```sh
GUIDE_LANG=fr bash samples/docker-compose/walkthroughs/1-discover-with-opentelemetry/2-complete-a-contract/play.sh
```

Appuyez sur **Entrée** à chaque pause jusqu'à ce que le script ait rejoué le trafic. Cette fois, le service s'appelle
`greenhouse-api`, comme le contrat dans Microcks : API Foundry rattache donc les deux par leur nom.

Le contrat connaît trois statuts (`seedling`, `growing`, `ready`) et dit que chaque plante a une espèce.

## 2. Voir les écarts

Connectez-vous à http://localhost:8084 avec `nadia`, mot de passe `nadia-password`, puis ouvrez **Qualité** et
cliquez sur le type **Trafic**.

Vous voyez cinq écarts, sur trois niveaux :

| Écart | Niveau |
| --- | --- |
| Le champ `moisture` n'est pas déclaré, sur deux opérations | Info |
| La réponse 404 n'est pas déclarée | Avertissement |
| `status` contient `flowering`, hors de l'énumération | Erreur |
| `species` est nul pour une plante | Erreur |

![L'écran Qualité, type Trafic : cinq écarts, dont deux erreurs pour les clients](../../../../../../static/img/fr/complete-gaps.png)

Dans l'onglet **Couverture du trafic**, vous voyez aussi que `POST /plants/{plantId}/waterings` est appelée mais absente du
contrat.

## 3. Décider qui a raison

De retour dans **Constats**, cliquez sur une ligne de `GET /plants/{id}`, puis sur **Examiner**. Tous les écarts de cette opération s'ouvrent ensemble, et
**Qui a raison ?** les règle un par un.

Commencez par l'espèce. Chaque plante devrait en avoir une : le service a tort.

1. Dans la liste **Écart**, choisissez `200 · species`.
2. Choisissez **L'implémentation semble fausse**.
3. Cliquez sur **Proposer le test Microcks**.

Votre décision apparaît avec votre nom, et un lien pour lancer le test Microcks de cette opération.

## 4. Obtenir le contrat à jour

Restez sur le même écran pour le statut. Les plantes fleurissent : le contrat est en retard.

1. Dans la liste **Écart**, choisissez `200 · status`.
2. Choisissez **Le contrat est en retard**.
3. Cliquez sur **Créer la PR sur git**.

![Qui a raison ? L'écart 200 · status est choisi, avec Le contrat est en retard](../../../../../../static/img/fr/complete-who-is-right.png)

Votre décision est gardée, et vous voyez la seule ligne qui change :

![Le changement du contrat : flowering rejoint l'énumération des statuts](../../../../../../static/img/fr/complete-change.png)

API Foundry prévient aussi que le changement est risqué pour les clients, car ils peuvent recevoir une valeur qu'ils ne
connaissent pas, et suggère une nouvelle version du contrat.

Tous les contrôles ont réussi. L'exemple ne simule aucune forge Git : cliquez donc sur **Télécharger le contrat
corrigé**.

Seul l'écart que vous avez tranché en faveur du service a changé le contrat.

## Et ensuite

- [Découvrir des workflows Arazzo](arazzo-workflows.md) : trouver un parcours métier dans le trafic.
- [Quand le contrat et le trafic divergent](../../explanations/contract-and-traffic.md) : comprendre pourquoi API Foundry vous
  demande au lieu de choisir.
