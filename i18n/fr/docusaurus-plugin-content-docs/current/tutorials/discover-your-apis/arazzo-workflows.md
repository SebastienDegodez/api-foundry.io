---
title: "Découvrir des workflows Arazzo"
description: "Transformer les sessions de conseillers en assurance en un workflow Arazzo de cinq étapes."
sidebar_position: 3
---

# Découvrir des workflows Arazzo

Transformez les appels d'un parcours métier en workflow Arazzo.

Des conseillers en assurance étudient des entreprises : ils ouvrent un dossier, valident ses données, puis décident.
Personne n'a écrit ce parcours. API Foundry le trouve dans le trafic, étape par étape.

![Construire un workflow de cinq étapes depuis le trafic, puis prévisualiser le fichier Arazzo](../../../../../../static/img/fr/arazzo-workflows.gif)

> **Avant de commencer**
>
> - L'exemple tourne : [Démarrage rapide](../quickstart.md).

## 1. Démarrer le service et ses conseillers

Depuis la racine du dépôt :

```sh
GUIDE_LANG=fr bash samples/docker-compose/walkthroughs/1-discover-with-opentelemetry/3-arazzo-workflow/play.sh
```

Appuyez sur **Entrée** à chaque pause jusqu'à ce que le script ait rejoué les conseillers : deux tours de cinq
entreprises. Tous les appels d'une session portent le même en-tête `x-correlation-id`.

## 2. Construire les workflows

1. Ouvrez http://localhost:8084. Déconnectez-vous si un autre tutoriel vous a laissé connecté, puis connectez-vous avec
   `karim`, mot de passe `karim-password`.
2. Ouvrez **Workflows**, puis **Construire depuis le trafic**.
3. Comme contrat, donnez `samples/docker-compose/contracts/underwriting-cases-1.0.0.yaml`.
4. Comme en-tête de corrélation, tapez `x-correlation-id`. Décochez **Se rabattre sur trace_id quand l'en-tête manque**.
5. Cliquez sur **Construire les workflows depuis le trafic**.

![Construire depuis le trafic : le contrat est choisi, l'en-tête de corrélation saisi, le repli décoché](../../../../../../static/img/fr/arazzo-build.png)

Vous voyez un workflow de cinq étapes, suivi par huit sessions, et une variante plus courte suivie par deux : créer,
lire, décider. Cette variante est l'entreprise que personne ne connaissait, qui ne demande aucune revue des données.

![Le workflow trouvé : cinq étapes, l'identifiant du dossier passé de l'une à l'autre, et la variante plus courte](../../../../../../static/img/fr/arazzo-workflow.png)

## 3. Lire le résultat

Cliquez sur **Prévisualiser**, puis sur **Télécharger le .arazzo.yaml**, et ouvrez le fichier.

![Le fichier Arazzo : chaque contrôle qui s'applique a réussi, puis les étapes avec l'identifiant du dossier transmis](../../../../../../static/img/fr/arazzo-file.png)

Remarquez que :

- un conseiller qui a demandé plusieurs fois « est-ce prêt ? » donne une étape, pas plusieurs ;
- `caseId`, renvoyé par la première étape, alimente toutes les suivantes.

Le trafic ne contient que des appels réussis. Les nouvelles tentatives quand un dossier n'est pas prêt et les chemins
d'erreur restent à ajouter.

## Et ensuite

- [Des exemples depuis une feature](../build-examples/examples-from-a-feature.md) : donner leurs exemples à vos API.
- [Ligne de commande](../../references/cli.md) : construire des workflows avec `foundry workflows`.
