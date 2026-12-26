---
title: "Générer un client depuis un contrat"
description: "Écrire le client C#, Python ou Java typé d'une API depuis un contrat en fichier ou en adresse, sans serveur API Foundry."
sidebar_position: 3
---

# Générer un client depuis un contrat

Écrivez le client typé d'une API à partir de son seul contrat, en C#, en Python ou en Java.

Il ne faut ni serveur API Foundry ni jeton : un fichier sur votre poste, ou une adresse lisible par tous, suffit.

![Générer un client C# depuis un contrat en fichier, puis lister le code](../../../../../../static/img/fr/client-from-a-contract.gif)

## Prérequis

- Le binaire `foundry` dans le `PATH`. Pour le construire : `dotnet publish src/Foundry.Cli -c Release -r linux-x64`.
- [Kiota](https://learn.microsoft.com/openapi/kiota/install) dans le `PATH`, à la version qu'épingle `foundry`. La commande
  nomme cette version quand elle ne la trouve pas.
- Un contrat OpenAPI 3.x en un seul fichier.

## 1. Générer le client

Lancez la commande à la racine de votre dépôt. Donnez un fichier :

```sh
foundry client generate --contract order-api-1.3.yaml --lang csharp
```

Ou une adresse `https` :

```sh
foundry client generate --contract https://contracts.example.com/order-api.yaml --lang csharp
```

Vous obtenez :

```text
Kiota wrote the client of Order API 1.3 in src/Generated/OrderAPI/ (OrderAPIClient).
Its packages, as Kiota lists them: Microsoft.Kiota.Abstractions, Microsoft.Kiota.Http.HttpClientLibrary, ...
The contract gives no address its code can call: give the one of the API (BaseUrl) before the first call.
```

La sortie donne aussi la version de Kiota et de chaque paquet.

| `--lang` | Le code va dans |
| --- | --- |
| `csharp` | `src/Generated/<Api>/` |
| `python` | `src/generated/<api>/` |
| `java` | `src/main/java/generated/<api>/` |

## 2. Ajouter les paquets

Ajoutez à votre projet les paquets que liste la commande. Commitez ensuite le code généré avec son `kiota-lock.json`, qui
garde les opérations choisies.

## 3. Donner l'adresse de l'API

Le client appelle le premier serveur du contrat. Quand le contrat ne donne aucun serveur utilisable, comme ici, renseignez
`BaseUrl` avant le premier appel.

## Ne générer que ce que vous appelez

Nommez les opérations par leur `operationId` :

```sh
foundry client generate --contract order-api-1.3.yaml --lang csharp --ops createOrder
```

Le verrou les retient : le passage suivant sans `--ops` génère les mêmes opérations.

## En cas de problème

### `--contract reads a file or an address, without a Foundry instance`

`--update`, `--project`, `--foundry-url` et `--team-space-id` demandent un serveur. Retirez-les.

### L'adresse est refusée

Seul `https` est accepté, sauf sur votre propre poste, et le contrat doit être lisible sans connexion. Téléchargez le
fichier et donnez son chemin.

### Le contrat renvoie à d'autres fichiers

Réunissez-le d'abord en un seul fichier.

## Et ensuite

- [Générer le client d'une API](../../tutorials/document-your-apis/generate-a-client.md) : partir du portail, contre le mock.
- [Ligne de commande](../../references/cli.md) : voir chaque commande et chaque code de sortie.
