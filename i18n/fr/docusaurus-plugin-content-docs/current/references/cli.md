---
title: "Ligne de commande"
description: "Les commandes de foundry, les réglages qu'elles partagent et leurs codes de sortie."
sidebar_position: 1
---

# Ligne de commande

Trouvez chaque commande de `foundry`, les réglages qu'elles partagent et leurs codes de sortie.

`foundry <command> --help` affiche toutes les options.

## Commandes qui tournent seules

Elles lisent des fichiers, ou une API importée dans Microcks, et n'ont pas besoin d'un serveur API Foundry.

| Commande | Ce qu'elle fait |
| --- | --- |
| `foundry generate` | Génère les exemples d'un contrat et les contrôle |
| `foundry audit` | Audite un contrat avec le jeu de règles intégré, ou celui d'une équipe, et écrit un rapport SARIF 2.1.0 avec `--sarif` |
| `foundry score` | Compte les [points](contract-points.md) d'un fichier de contrat, et liste quoi corriger ; `--json` les écrit pour un script |
| `foundry client generate --contract` | Génère le client typé d'un contrat, depuis un fichier ou une adresse `https` |

Pour `generate` et `audit`, `--contract` prend un chemin de fichier, ou `microcks:<nom de l'API>:<version>`.

## Commandes qui appellent un serveur

| Commande | Ce qu'elle fait |
| --- | --- |
| `foundry review` | Liste, accepte, corrige, rejette, approuve, prévisualise ou télécharge une proposition |
| `foundry pr` | Ouvre la pull request d'une proposition |
| `foundry traffic` | Importe un fichier HAR dans le trafic de l'espace d'équipe |
| `foundry divergences` | Liste les écarts entre les contrats et leur trafic |
| `foundry workflows` | Construit des workflows Arazzo depuis le trafic, ou complète les exemples d'un document Arazzo |
| `foundry correction` | Prévisualise la version corrigée d'un contrat audité ; `--open` ouvre sa pull request |
| `foundry apis` | Liste les API du catalogue, avec le [statut](contract-points.md) de chaque contrat |
| `foundry call` | Appelle une opération sur sa simulation, ou sur son environnement de test avec `--target recette` |
| `foundry client generate` | Génère le client typé d'une API du catalogue, dirigé vers son mock |
| `foundry migrate` | Liste les lignes de votre code touchées par un changement cassant ; `--apply` écrit les corrections |

| Réglage | Option | Variable |
| --- | --- | --- |
| Adresse du serveur | `--foundry-url` | `FOUNDRY_URL` |
| Votre jeton, envoyé en HTTPS seulement (sauf vers le poste local) | aucune | `FOUNDRY_TOKEN` |
| Espace d'équipe | `--team-space-id` | `FOUNDRY_TEAM_SPACE` |

## Options de `foundry generate`

| Option | Sens | Défaut |
| --- | --- | --- |
| `--team-space` | Le dossier qui contient `.foundry/`, nommé avec des minuscules, des chiffres et des `-` | dossier courant |
| `--technique` | Une technique à lancer : `nominal`, `declared-error`, `boundary-values`, `equivalence-partitions` | celles d'usage |
| `--output-directory` | Où les fichiers sont écrits | dossier courant |
| `--out` | `files`, ou `zip` pour une seule archive | `files` |
| `--merge-into` | Le fichier d'exemples auquel ajouter les nouveaux ; pas avec `--out zip` | aucun |
| `--report-json` | Où écrire le rapport destiné à une machine ; `--report-schema` affiche son schéma | aucun |

## Options de `foundry audit`

| Option | Sens | Défaut |
| --- | --- | --- |
| `--contract` | Le fichier du contrat, ou `microcks:<nom de l'API>:<version>` | obligatoire |
| `--team-space` | Le dossier qui contient `.foundry/`, dont les règles d'audit s'appliquent | aucun : `foundry v1` |
| `--sarif` | Où écrire le rapport SARIF | aucun |

## Options de `foundry client generate`

| Option | Sens | Défaut |
| --- | --- | --- |
| `--lang` | `csharp`, `java`, `python`, `typescript`, `go`, `php`, `ruby` ou `dart` | obligatoire |
| `--contract` | Un contrat en fichier ou à une adresse `https`, lu sans serveur | le contrat du catalogue |
| `--ops` | Les opérations à générer, par `operationId`, séparées par des virgules | celles du verrou, sinon toutes |
| `--update` | Fait passer le client au contrat en vigueur ; pas avec `--contract` | la version du verrou |

## Codes de sortie

| Code | Sens |
| --- | --- |
| `0` | Succès : aucun contrôle n'a échoué |
| `1` | La commande n'a pas pu tourner : fichier, contrat, Microcks ou serveur |
| `2` | `generate`, `workflows`, `correction`, `pr` : un contrôle a échoué. `audit` : un constat est une erreur. `divergences` : il y a un écart |
| `3` | `generate --merge-into` : rien de nouveau à ajouter |
| `64` | La ligne de commande n'est pas valide |
| `130` | Interrompue |

`foundry call` a ses propres codes :

| Code | Sens |
| --- | --- |
| `0` | Succès |
| `1` | L'appel n'a pas été envoyé |
| `2` | Une erreur 4xx que le contrat déclare |
| `3` | Une réponse que le contrat ne déclare pas, n'importe quel 5xx, ou aucune réponse |

Aucun code ne dit jamais si une implémentation respecte son contrat : la tester est le travail de Microcks.

## Voir aussi

- [Générer des exemples dans une pipeline](../guides/automation/generate-in-a-pipeline.md)
- [Auditer un contrat dans une pipeline](../guides/automation/audit-a-contract.md)
- [Générer un client depuis un contrat](../guides/automation/generate-a-client-from-a-contract.md)
- [Pourquoi une personne décide toujours](../explanations/why-a-person-decides.md)
