---
title: "Des exemples avec l'IA"
description: "Laisser l'IA remplir la valeur que rien d'autre ne connaît, comparer avec une génération sans IA, et la relire."
sidebar_position: 2
---

# Des exemples avec l'IA

Laissez l'IA remplir la seule valeur que rien d'autre ne connaît, et gardez le dernier mot.

Un contrat demande un prix et n'en dit presque rien. Vous générez le même exemple sans IA, puis avec IA, et vous comparez.
L'IA de l'exemple est simulée par Microcks : pas de compte, pas de clé, toujours la même réponse.

![Le même contrat sans IA, puis avec IA : le prix passe de 1.00 à 12.50](../../../../../../static/img/fr/examples-with-ai.gif)

> **Avant de commencer**
>
> - L'exemple tourne : [Démarrage rapide](../quickstart.md), étape 1.

## 1. Trouver le trou

Ouvrez `samples/docker-compose/uploads/pastry-ai-gap.yaml`. Une pâtisserie a deux champs obligatoires :

```yaml
name:
  type: string
  example: Millefeuille
price:
  type: number
  minimum: 0.50
  multipleOf: 0.50
```

Le contrat donne un exemple pour `name`. Pour `price`, il ne donne que des règles.

## 2. Générer sans IA

L'équipe de Karim n'a pas d'IA.

1. Ouvrez http://localhost:8084 et connectez-vous avec `karim`, mot de passe `karim-password`.
2. Ouvrez **Exemples** et choisissez **Exemples depuis un contrat**.
3. Sous **Contrat**, choisissez le fichier `pastry-ai-gap.yaml`.
4. Cliquez sur **Générer les exemples**.

![La revue sans IA : un prix de 1.00, dont l'origine est un générateur](../../../../../../static/img/fr/ai-without.png)

Le prix est `1.00`, et son origine est `générateur`. La valeur respecte le contrat, mais aucune boutique ne vend un
mille-feuille à ce prix.

## 3. Générer avec IA

L'équipe de Nadia a droit à l'IA.

1. Déconnectez-vous, puis connectez-vous avec `nadia`, mot de passe `nadia-password`.
2. Générez à nouveau, avec le même fichier.

![La revue avec IA : un prix de 12.50, signalé comme généré par l'IA, avec un score sous le seuil de l'équipe](../../../../../../static/img/fr/ai-with.png)

Le prix est maintenant `12.50`, et son origine est **IA**. Remarquez que `name` n'a pas changé : le contrat le donnait
déjà, l'IA n'a donc pas été interrogée.

## 4. Relire ce que l'IA a écrit

L'exemple indique **Généré par l'IA, à relire**. Son score est de 0,70, sous le seuil de l'équipe, 0,80 : une valeur de
l'IA pèse moins qu'une valeur du contrat.

Vous avez trois choix :

- **Accepter** l'exemple, si le prix vous convient ;
- **Corriger**, pour écrire un meilleur prix ;
- **Régénérer l'IA**, pour redemander. Ici la réponse reste la même, puisque l'IA est simulée.

Cliquez sur **Accepter**. À partir d'ici, l'exemple suit le même chemin que dans
[Des exemples depuis une feature](examples-from-a-feature.md) : un aperçu, puis un ZIP.

## Et ensuite

- [Lire une API et l'essayer](../document-your-apis/read-and-try.md) : voir les exemples du côté d'un développeur.
- [D'où vient une valeur](../../explanations/where-a-value-comes-from.md) : comprendre pourquoi l'IA passe en dernier.
- [Utiliser les valeurs de votre équipe](../../guides/team/use-team-values.md) : avoir moins souvent besoin de l'IA.

Pour rejouer ce tutoriel avec un script qui vérifie chaque étape, lancez :

```sh
GUIDE_LANG=fr bash samples/docker-compose/walkthroughs/2-build-examples/2-with-ai/play.sh
```
