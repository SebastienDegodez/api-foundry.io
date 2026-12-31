---
title: "Utiliser les valeurs de votre équipe"
description: "Mettre des valeurs métier dans un dictionnaire pour que les exemples ressemblent à votre domaine."
sidebar_position: 2
---

# Utiliser les valeurs de votre équipe

Remplacez les valeurs générées par des valeurs que votre équipe reconnaît : numéros de contrat, noms de produits, codes
d'agence.

## Prérequis

- Un `.foundry/config.yaml` avec une `seed` ([Générer des exemples dans une pipeline](../automation/generate-in-a-pipeline.md)).
- Des valeurs fictives : un dictionnaire est commité et ses valeurs arrivent dans les simulations.

## 1. Écrire le dictionnaire

Créez un fichier dans `.foundry/dictionaries/`. Un fichier vise un champ des contrats. En CSV, la première ligne est le
nom du champ :

```csv
policyId
POL-7001
POL-7002
```

La même chose en YAML :

```yaml
policyId:
  - POL-7001
  - POL-7002
```

## 2. Générer à nouveau

```sh
foundry generate --contract claims-api-1.0.yaml
```

Chaque `policyId` que le contrat laisse libre prend maintenant une valeur du dictionnaire. Sous **Exemples** › **Revue**, ces
valeurs citent le fichier d'où elles viennent.

## 3. Le partager

Commitez le fichier et ouvrez une pull request, comme pour tout autre changement. La génération suivante lit la nouvelle
version.

## En cas de problème

### Un champ garde son ancienne valeur

Le contrat donne à ce champ un `example` ou un `enum`, ou un scénario Gherkin le fixe. Les deux passent avant un
dictionnaire : voir [D'où vient une valeur](../../explanations/where-a-value-comes-from.md).

### La revue dit qu'un dictionnaire n'est pas utilisé

Aucun champ du contrat ne porte le nom de la première ligne. Vérifiez son orthographe.

## Et ensuite

- [Dossier d'équipe `.foundry/`](../../references/team-folder.md) : tout ce qu'une équipe peut régler
