---
slug: /
title: "Documentation d'API Foundry"
description: "Donner à chaque API un contrat fiable et des exemples prêts à simuler, avec une revue avant chaque livraison."
sidebar_position: 1
---

# Documentation d'API Foundry

Donnez à chaque API un contrat fiable, des exemples prêts à simuler, et une page lisible par les développeurs et les
agents.

API Foundry part de ce que vous avez déjà : vos contrats OpenAPI, vos scénarios Gherkin et le trafic de vos environnements
de test. Il propose, vous relisez, et [Microcks](https://microcks.io) sert le résultat.

## Commencer

- [Démarrage rapide](tutorials/quickstart.md) : lancez API Foundry sur votre poste et auditez un premier contrat.
- [Qu'est-ce qu'API Foundry ?](overview/what-is-api-foundry.md) : voyez ce qu'il produit, et pour qui.

## Avancer avec votre agent

Collez ce prompt dans votre agent de code :

```text
Lis https://sebastiendegodez.github.io/api-foundry.io/fr/llms.txt, puis aide-moi avec API Foundry. Demande-moi d'abord ce que je veux : découvrir une API depuis son trafic, construire des exemples pour Microcks, ou générer le client d'une API.
```

Chaque page a un bouton **Agent** qui la copie en Markdown. Vous pouvez aussi ajouter `.md` à son adresse.

## Suivre un parcours

- [Découvrir ses API](tutorials/discover-your-apis/contract-from-traffic.md) : branchez OpenTelemetry, obtenez un contrat,
  trouvez vos workflows Arazzo.
- [Construire ses exemples](tutorials/build-examples/examples-from-a-feature.md) : transformez des scénarios en exemples,
  avec ou sans IA.
- [Documenter ses API](tutorials/document-your-apis/read-and-try.md) : lisez une API, essayez-la sur son mock, générez son
  client.
- [Vérifier ses contrats](tutorials/check-your-contracts/find-security-risks.md) : trouvez les risques de sécurité d'un
  contrat, d'après l'OWASP API Security Top 10.

## Trouver son chemin

La documentation suit [Diátaxis](https://diataxis.fr). Choisissez la partie qui répond à votre besoin du moment :

- [Tutoriels](tutorials/index.md) : apprendre en faisant, sur un exemple qui tourne sur votre poste.
- [Guides pratiques](guides/index.md) : réussir une tâche dans votre projet.
- [Explications](explanations/index.md) : comprendre pourquoi API Foundry marche ainsi.
- [Références](references/index.md) : chercher une commande, un fichier ou une règle.
