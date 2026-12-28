---
title: "Guides pratiques"
description: "Des recettes pour votre projet : exemples, audit, code client, réglages de l'équipe et trafic."
sidebar_position: 3
---

# Guides pratiques

Réussissez une tâche dans votre projet.

Vous découvrez API Foundry ? Commencez par le [Démarrage rapide](../tutorials/quickstart.md).

## Automatisation

- [Générer des exemples dans une pipeline](automation/generate-in-a-pipeline.md) : garder les exemples d'une API à jour
  depuis la CI.
- [Auditer un contrat dans une pipeline](automation/audit-a-contract.md) : arrêter un contrat qui a des erreurs avant son
  merge.
- [Générer un client depuis un contrat](automation/generate-a-client-from-a-contract.md) : écrire du code typé depuis un
  fichier ou une adresse, sans serveur.

## Réglages de l'équipe

- [Choisir les règles d'audit de votre équipe](team/choose-audit-rules.md) : changer un niveau, ou activer les règles de
  sécurité.
- [Utiliser les valeurs de votre équipe](team/use-team-values.md) : faire ressembler les exemples à votre domaine.
- [Augmenter les points de votre API](team/raise-contract-points.md) : corriger d'abord ce qui aide le plus ceux qui
  l'appellent.

## Réglages de l'instance

- [Choisir les langages des clients de votre instance](instance/choose-client-languages.md) : ne proposer que les langages
  de votre entreprise.

## Trafic

- [Envoyer du trafic depuis un OpenTelemetry Collector](traffic/send-traffic.md) : laisser API Foundry observer un
  environnement de test.
