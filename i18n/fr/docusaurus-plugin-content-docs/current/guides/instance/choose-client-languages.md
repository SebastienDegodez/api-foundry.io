---
title: "Choisir les langages des clients de votre instance"
description: "Proposer les clients typés de vos API dans les seuls langages de votre entreprise."
sidebar_position: 1
---

# Choisir les langages des clients de votre instance

Proposez les clients typés de vos API dans les seuls langages de votre entreprise.

API Foundry propose huit langages. Votre liste les remplace, pour toutes les équipes et pour vos partenaires.

## Prérequis

- Le droit de changer les réglages du serveur API Foundry et de le redémarrer.

## 1. Écrire la liste

Donnez les langages dans l'ordre où vous voulez les montrer, séparés par des virgules. Le premier est choisi sur la page.

| Vous lancez API Foundry avec | Vous réglez |
| --- | --- |
| Des variables d'environnement | `FOUNDRY_CLIENTS_LANGUAGES=csharp,typescript` |
| Le chart Helm | `clients.languages: [csharp, typescript]` |

Pour l'essayer sur l'exemple, depuis la racine du dépôt :

```sh
cd samples/docker-compose
FOUNDRY_CLIENTS_LANGUAGES=csharp,typescript docker compose up -d
```

Les valeurs possibles sont `csharp`, `java`, `python`, `typescript`, `go`, `php`, `ruby` et `dart`.

## 2. Vérifier la page d'une API

Redémarrez le serveur, puis ouvrez l'onglet **SDK** d'une API. Il montre C#, puis TypeScript, et rien d'autre.

## 3. Vérifier la ligne de commande

Demandez au serveur un langage absent de la liste :

```sh
foundry client generate 'Underwriting cases' --lang php
```

La commande n'écrit aucun fichier et répond :

```text
php n'est pas proposé ici. Langages proposés : csharp, typescript
```

## Ce que la liste ne change pas

| Cas | Ce qui se passe |
| --- | --- |
| Un client déjà généré dans un langage que vous retirez | Son code reste. La commande ne le met plus à jour |
| `foundry client generate --contract` | Tous les langages restent possibles : aucun serveur n'est appelé |
| Une ligne de commande plus ancienne | Elle garde tous les langages |
| Un dépôt SDK .NET, quand vous retirez `csharp` | Il continue d'être régénéré. Aucun nouveau ne peut être créé |

## En cas de problème

### Le serveur ne démarre pas : « is no language Foundry writes a client in »

Le message nomme la valeur fausse et les valeurs possibles. Corrigez-la, puis redémarrez.

### Le serveur ne démarre pas : « names no language »

La liste est vide. Donnez au moins un langage, ou retirez le réglage pour les proposer tous.

## Et ensuite

- [Générer le client d'une API](../../tutorials/document-your-apis/generate-a-client.md) : suivre ce que fait un
  développeur.
- [Générer un client depuis un contrat](../automation/generate-a-client-from-a-contract.md) : voir où va le code dans chaque
  langage.
