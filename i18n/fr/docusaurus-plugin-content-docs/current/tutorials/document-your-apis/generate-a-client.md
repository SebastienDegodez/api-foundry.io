---
title: "Générer le client d'une API"
description: "Copier une commande depuis la page d'une API et obtenir son client .NET typé, dirigé vers le mock."
sidebar_position: 2
---

# Générer le client d'une API

Vous avez lu l'API et vous l'avez essayée. Dans ce tutoriel, vous générez son client .NET : du code typé qui appelle
d'abord le mock, pour commencer avant que la vraie API soit prête.

> **Avant de commencer**
>
> - [Lire une API et l'essayer](read-and-try.md) : vous connaissez l'API Underwriting cases.

## 1. Copier la commande

1. Ouvrez http://localhost:8084, connecté avec `karim`, mot de passe `karim-password`.
2. Ouvrez **Catalogue**, puis cliquez sur **Opérations** sur la carte `Underwriting cases`.
3. Ouvrez l'onglet **SDK**.
4. Cliquez sur **Copier la commande**.

![L'onglet SDK : le client .NET est prêt, avec la commande à copier et ce dont le client est fait](../../../../../../static/img/fr/portal-sdk.png)

La commande est courte :

```sh
foundry client generate 'Underwriting cases' --lang csharp
```

## 2. La lancer

Dans votre projet, vous lanceriez cette commande à la racine de votre dépôt. Ici, un script la lance pour vous dans un
conteneur : vous n'avez rien à installer. Depuis la racine du dépôt :

```sh
GUIDE_LANG=fr bash samples/docker-compose/walkthroughs/3-document-your-apis/2-generate-a-client/play.sh
```

Appuyez sur **Entrée** à chaque pause jusqu'à ce que le client soit écrit. Le premier passage construit le conteneur, ce
qui prend quelques minutes.

## 3. Regarder le code

Ouvrez `samples/docker-compose/out/src/Generated/UnderwritingCases`. Ce dossier joue le dépôt du développeur.

| Vous trouvez | C'est |
| --- | --- |
| `UnderwritingCasesClient.cs` | Le point d'entrée, déjà dirigé vers le mock |
| Un constructeur de requête par opération | Les appels, typés |
| Une classe par schéma | Les corps que vous envoyez et recevez |
| `kiota-lock.json` | La version du contrat dont le code est issu |

Relancez le script : le même contrat donne le même code. Quand le contrat change, vous générez à nouveau et vous lisez la
différence dans une pull request.

🎉 Vous tenez un client pour une API que vous ne connaissiez pas il y a deux tutoriels.

## Et ensuite

- Ne générez que ce que vous appelez : ajoutez `--ops createUnderwritingCase` à la commande.
- [Ligne de commande](../../references/cli.md), pour l'adresse du serveur et votre jeton.
- Seul .NET est généré pour l'instant.
