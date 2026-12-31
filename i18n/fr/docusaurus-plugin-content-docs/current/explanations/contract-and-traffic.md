---
title: "Quand le contrat et le trafic divergent"
description: "Pourquoi API Foundry compare les contrats au trafic observé, et pourquoi il ne désigne jamais le gagnant."
sidebar_position: 2
---

# Quand le contrat et le trafic divergent

Un contrat dit ce qu'une API promet. Le trafic montre ce qu'elle fait. Avec le temps, les deux s'éloignent sans que
personne ne le voie : les simulations répondent encore, les tests passent encore, et un consommateur casse.

![L'écran Qualité, filtré sur le trafic : cinq écarts entre un contrat et son service, dont deux cassants pour les clients](../../../../../static/img/fr/complete-gaps.png)

## Un écart ne dit pas qui a tort

Prenez une plante dont le statut est `flowering`, une valeur que le contrat ne liste pas. Deux histoires collent :

- le service a gagné un statut, et le contrat est en retard ;
- le service a un bug, et le contrat a raison.

Les octets sont les mêmes dans les deux cas. Seule l'équipe sait laquelle est vraie. API Foundry montre donc l'écart
avec ses preuves et demande : qui a raison ?

```mermaid
flowchart LR
  G[Écart] --> Q{Qui a raison ?}
  Q -->|le contrat est en retard| C[Un changement minimal du contrat]
  Q -->|l'implémentation semble fausse| T[Un test Microcks à lancer]
```

S'il donnait toujours raison au trafic, chaque bug finirait dans le contrat. S'il donnait toujours raison au contrat, la
comparaison ne servirait à rien.

## Tous les écarts ne méritent pas une décision

Une valeur hors de son énumération rompt la promesse du contrat : elle appelle une décision. Un champ en plus ne casse
rien : c'est un signal. Chaque équipe peut changer cela, car un écart attendu qui revient sans cesse finit par cacher les
autres.

## Un service inconnu reste inconnu

Quand un service n'a pas de nom qu'API Foundry reconnaît, il pourrait deviner son contrat à partir de ses chemins.
Plusieurs contrats peuvent partager les mêmes chemins, et une mauvaise supposition donnerait de faux écarts. Le service
est listé comme non rattaché jusqu'à ce qu'une personne le rattache.

## Le trafic est un échantillon, pas une archive

API Foundry garde le trafic quelques jours, pour comparer et pour proposer. Il est fait pour des environnements de test,
jamais pour la production. Un contrat construit depuis le trafic garde la structure des appels, pas leurs valeurs.

## Voir aussi

- [Compléter un contrat existant](../tutorials/discover-your-apis/complete-a-contract.md), pour essayer
- [Envoyer du trafic depuis un OpenTelemetry Collector](../guides/traffic/send-traffic.md)
- [Dossier d'équipe `.foundry/`](../references/team-folder.md) : la clé `divergences`
