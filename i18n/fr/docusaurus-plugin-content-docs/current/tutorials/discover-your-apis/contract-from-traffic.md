---
title: "Un contrat depuis le trafic"
description: "Laisser API Foundry observer un service sans contrat, et obtenir le document OpenAPI que son trafic implique."
sidebar_position: 1
---

# Un contrat depuis le trafic

Obtenez le contrat OpenAPI d'un service que personne n'a documenté, depuis son trafic OpenTelemetry.

L'exemple lance un petit service de soin des plantes, sans contrat. API Foundry lit ses traces, propose les chemins, puis
écrit le contrat. Il garde la structure des appels, jamais leurs valeurs.

![Confirmer trois chemins, prévisualiser le contrat de greenhouse-lab, l'accepter](../../../../../../static/img/fr/contract-from-traffic.gif)

> **Avant de commencer**
>
> - L'exemple tourne : [Démarrage rapide](../quickstart.md).

## 1. Démarrer le service et son trafic

Depuis la racine du dépôt :

```sh
GUIDE_LANG=fr bash samples/docker-compose/walkthroughs/1-discover-with-opentelemetry/1-contract-from-traffic/play.sh
```

Le script fait trois choses, et attend **Entrée** entre les étapes :

1. il démarre la pile, et redémarre l'API de Foundry pour qu'il ne reste aucun ancien trafic ;
2. il démarre le service sous le nom `greenhouse-lab` ;
3. il joue une personne : lister les plantes, les lire, en planter une, en arroser deux, en demander une inconnue.

Le service envoie ses traces OpenTelemetry à un Collector, qui les passe à API Foundry. Le script vous dit que le flux
`greenhouse-lab` n'est pas rattaché : aucun contrat ne porte ce nom.

Laissez le script ouvert sur cette pause.

## 2. Confirmer les chemins

1. Ouvrez http://localhost:8084. Déconnectez-vous si vous êtes encore `karim`, puis connectez-vous avec `nadia`, mot de
   passe `nadia-password`.
2. Ouvrez **Réglages** › **Sources**, puis cherchez **Motifs de chemin**.

API Foundry a lu des appels à des plantes précises et propose le motif qu'il y a derrière : `/plants/{id}`. Vous voyez
aussi `/plants` et `/plants/{plantId}/waterings`.

![Les motifs de chemin : trois motifs à confirmer, avec les appels derrière chacun](../../../../../../static/img/fr/traffic-path-patterns.png)

Cliquez sur **Confirmer** pour chacun. Seul un motif confirmé devient une opération du contrat.

## 3. Construire le contrat

1. Ouvrez **Exemples** et choisissez **Contrat depuis le trafic**.
2. Sous **Flux**, choisissez `greenhouse-lab`.
3. Cliquez sur **Prévisualiser les changements**.

Vous voyez quatre opérations, avec leurs paramètres et leurs schémas, et tous les contrôles réussis.

![Le contrat proposé : les champs de chaque opération, combien de fois ils ont été vus et leurs types](../../../../../../static/img/fr/traffic-preview.png)

Cliquez sur **Télécharger l'OpenAPI**. Ouvrez le fichier : il décrit la structure des appels, et ne contient aucune des
valeurs qui ont circulé.

## 4. Le retrouver dans la vue d'ensemble

Ouvrez **Vue d'ensemble**, puis **Contrats proposés**. Le contrat de `greenhouse-lab` attend l'équipe : cliquez sur
**Relire**, puis sur **Accepter**.

![La vue d'ensemble : le contrat de greenhouse-lab attend une décision](../../../../../../static/img/fr/traffic-proposed-contract.png)

## Et ensuite

- [Compléter un contrat existant](complete-a-contract.md) : lancer le même service avec un contrat en retard.
- [Envoyer du trafic depuis un OpenTelemetry Collector](../../guides/traffic/send-traffic.md) : le faire avec vos propres
  services.
- [Quand le contrat et le trafic divergent](../../explanations/contract-and-traffic.md) : comprendre ce que le trafic peut
  prouver.
