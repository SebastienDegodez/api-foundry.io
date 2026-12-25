---
title: "Générer des exemples dans une pipeline"
description: "Lancer foundry generate en CI, n'ajouter que les nouveaux exemples à votre dépôt et s'arrêter si un contrôle échoue."
sidebar_position: 1
---

# Générer des exemples dans une pipeline

Gardez les exemples Microcks d'une API à jour depuis votre CI, sans la page web.

## Prérequis

- Le binaire `foundry` dans le `PATH`. Pour le construire : `dotnet publish src/Foundry.Cli -c Release -r linux-x64`.
- Un contrat OpenAPI 3.x dans votre dépôt.
- Un dossier nommé avec des minuscules, des chiffres et des `-` seulement, comme `payments-team` : son nom est celui de
  l'espace d'équipe.

## 1. Donner une graine à la génération

Créez `.foundry/config.yaml` dans ce dossier :

```yaml
seed: 4211
```

La valeur est à vous de choisir. Commitez-la : le même contrat et la même graine donnent les mêmes exemples.

## 2. Générer

```sh
foundry generate --contract order-api-1.3.yaml
```

Vous obtenez :

```text
Order API 1.3
POST /orders : nominal, constraint-negative
1/1 operations with a nominal, 1/1 with an error
...
Written: /work/payments-team/examples/order-api-1.3.examples.yaml
Written: /work/payments-team/examples/order-api-1.3.metadata.yaml
```

Le premier fichier contient les exemples. Le second dit à Microcks quel exemple répond à quelle requête. Lisez les
parties **Values to complete or review** et **Dispatchers deduced, to review** : elles listent ce qui demande votre
regard.

## 3. N'ajouter que le nouveau

Quand l'API a déjà un fichier d'exemples, fusionnez dedans :

```sh
foundry generate --contract order-api-1.3.yaml \
    --merge-into apis/order/order.examples.yaml
```

Un exemple déjà présent dans le fichier n'est jamais écrasé. Le code de sortie `3` veut dire qu'il n'y a rien de
nouveau.

## 4. Agir selon le code de sortie

```bash
code=0
foundry generate --contract order-api-1.3.yaml \
  --merge-into apis/order/order.examples.yaml || code=$?

case $code in
  0) echo "Nouveaux exemples : ouvrir une pull request" ;;
  3) echo "Rien de nouveau" ;;
  *) exit "$code" ;;
esac
```

## En cas de problème

### `seed missing in .foundry/config.yaml`

La commande cherche `.foundry/` dans le dossier courant. Lancez-la depuis le dossier qui le contient, ou nommez ce
dossier avec `--team-space`.

### `the team space folder must be named after its team space`

Le dossier qui contient `.foundry/` porte un autre genre de nom, comme `My_Repo`. Mettez `.foundry/` dans un dossier au
nom valide et donnez-le avec `--team-space`.

### Une réponse d'erreur n'a pas d'exemple

Soit le contrat ne la déclare pas (le rapport dit « 404 expected, not declared »), soit rien dans une requête ne peut la
provoquer (« response 409 not generated »). Déclarez la première dans le contrat ; écrivez la seconde à la main.

## Et ensuite

- [Utiliser les valeurs de votre équipe](../team/use-team-values.md)
- [Ligne de commande](../../references/cli.md) : chaque option et chaque code de sortie
