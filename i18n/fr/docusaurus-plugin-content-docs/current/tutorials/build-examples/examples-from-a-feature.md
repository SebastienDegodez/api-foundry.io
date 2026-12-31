---
title: "Des exemples depuis une feature"
description: "Transformer une feature Gherkin en cinq exemples relus pour Microcks, sans IA."
sidebar_position: 1
---

# Des exemples depuis une feature

Transformez les scénarios Gherkin que votre équipe écrit déjà en exemples pour Microcks.

Le [Démarrage rapide](../quickstart.md) a montré que Claims API n'a aucun exemple. Vous lui en donnez cinq, depuis la
feature de l'équipe des sinistres, sans IA. Vous repartez avec un ZIP que Microcks peut importer.

![Générer cinq exemples depuis une feature, les accepter, les contrôler et approuver](../../../../../../static/img/fr/examples-from-a-feature.gif)

> **Avant de commencer**
>
> - L'exemple tourne : [Démarrage rapide](../quickstart.md), étape 1.

## 1. Regarder d'où vous partez

Le contrat, `samples/docker-compose/contracts/claims-api-1.0.yaml`, déclare trois opérations : déclarer un sinistre, le
lire, le clore.

Les scénarios sont dans `samples/docker-compose/walkthroughs/2-build-examples/1-without-ai/claims.feature`. En voici une
partie :

```gherkin
@operation:GET_/claims/{claimId}
Scenario: Consulter un sinistre
  When Lina consulte le sinistre <claimId>

  Examples:
    | claimId | policyId | occurredOn | estimatedAmount |
    | CL-71   | POL-1042 | 2026-11-02 | 1850            |
```

Remarquez deux choses :

- une étiquette comme `@operation:GET_/claims/{claimId}` relie chaque scénario à une opération du contrat ;
- chaque ligne d'un tableau `Examples` deviendra un exemple.

## 2. Générer les exemples

1. Connectez-vous avec `karim`, mot de passe `karim-password`. Karim appartient à `claims-team`.
2. Ouvrez **Exemples** et choisissez **Exemples depuis un contrat**.
3. Dans la liste **API importée dans Microcks**, choisissez Claims API.
4. Sous **Scénarios**, déposez `claims.feature`.
5. Cliquez sur **Générer les exemples**.

![L'écran Exemples : Claims API choisie comme contrat, claims.feature reliée à trois opérations](../../../../../../static/img/fr/feature-generate.png)

L'onglet **Revue** s'ouvre sur votre proposition.

## 3. Les relire

Vous voyez cinq exemples, un par ligne de la feature :

- `declarer-un-sinistre-1`, `declarer-un-sinistre-2` et `declarer-un-sinistre-3` ;
- `consulter-un-sinistre-1` ;
- `clore-un-sinistre-1`.

![L'onglet Revue : cinq exemples, l'origine de leurs valeurs et le contenu de celui qui est choisi](../../../../../../static/img/fr/feature-review.png)

Choisissez-en un. Chaque valeur dit d'où elle vient : une cellule du tableau Gherkin, le contrat ou un générateur.

Cliquez sur **Accepter** pour chaque exemple. Pour voir comment marche un refus, cliquez sur **Rejeter** pour l'un d'eux
et dites pourquoi : il ne sera pas livré.

## 4. Les emporter

Cliquez sur **Prévisualiser**. API Foundry contrôle ce qui va partir : le contrat est valide, les exemples sont valides,
les corps respectent le contrat, aucun secret ne s'y trouve.

![L'aperçu : le fichier à livrer, la raison de chaque exemple et les contrôles](../../../../../../static/img/fr/feature-preview.png)

Cliquez sur **Approuver**, puis sur **Télécharger le ZIP**. L'exemple ne simule aucune forge Git : il n'y a donc pas de
pull request à ouvrir ici.

## Et ensuite

- [Des exemples avec l'IA](examples-with-ai.md) : remplir la valeur que rien d'autre ne connaît.
- [Générer des exemples dans une pipeline](../../guides/automation/generate-in-a-pipeline.md) : le faire depuis la CI, sans
  la page.
- [D'où vient une valeur](../../explanations/where-a-value-comes-from.md) : comprendre ce que vous lisez en revue.

Pour rejouer ce tutoriel avec un script qui vérifie chaque étape, lancez :

```sh
GUIDE_LANG=fr bash samples/docker-compose/walkthroughs/2-build-examples/1-without-ai/play.sh
```
