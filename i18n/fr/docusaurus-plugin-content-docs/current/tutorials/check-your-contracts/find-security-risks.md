---
title: "Trouver les risques de sécurité d'un contrat"
description: "Auditer un contrat fragile, lire un constat pour chaque catégorie de l'OWASP API Security Top 10, puis les corriger."
sidebar_position: 1
---

# Trouver les risques de sécurité d'un contrat

Voyez les risques de sécurité qu'un contrat révèle, avant que quelqu'un écrive le code derrière.

Vous auditez un premier brouillon d'Order API qui contient dix problèmes, un pour chaque catégorie de
l'[OWASP API Security Top 10](https://owasp.org/API-Security/editions/2023/en/0x11-t10/). Puis vous auditez sa version
corrigée.

![Auditer Order API 0.9, lire ses dix constats de sécurité, puis auditer la version 1.0, qui n'en a aucun](../../../../../../static/img/fr/security-risks.gif)

> **Avant de commencer**
>
> - L'exemple tourne : [Démarrage rapide](../quickstart.md).

## 1. Importer le contrat fragile

Téléchargez le brouillon, puis donnez-le à Microcks :

```sh
curl -fsSLO https://raw.githubusercontent.com/SebastienDegodez/api-foundry.io/main/static/samples/order-api-0.9.yaml
curl -F "file=@order-api-0.9.yaml" "http://localhost:8585/api/artifact/upload?mainArtifact=true"
```

Microcks répond avec le nom de l'API :

```text
Order API:0.9
```

## 2. Lancer l'audit

1. Ouvrez http://localhost:8084. Déconnectez-vous si vous êtes encore `karim`, puis connectez-vous en tant que `nadia`,
   mot de passe `nadia-password`.
2. Ouvrez **Qualité** et cliquez sur **Lancer l'audit**.
3. Cliquez sur le type **Sécurité**, puis sur **Order API 0.9** dans la liste.

Le jeu de règles est `payments-team v3` : cette équipe a activé les règles de sécurité. Le brouillon a deux
erreurs et huit avertissements.

![Les dix constats d'Order API 0.9, de API1:2023 à API10:2023, chacun avec son endroit, son niveau et sa raison](../../../../../../static/img/fr/security-findings.png)

## 3. Lire les constats

Chaque constat nomme sa catégorie OWASP et l'endroit dans le contrat. Cliquez dessus pour lire la raison. Voici ce que le brouillon laisse arriver :

| Catégorie | Dans le brouillon | Ce qui peut mal tourner |
| --- | --- | --- |
| API1 | `orderId` est un entier | Un appelant lit la commande 1042, puis essaie la 1043 |
| API2 | `GET /orders/{orderId}` n'a aucun schéma de sécurité | N'importe qui lit une commande |
| API3 | Le remboursement accepte toute propriété en plus | Un appelant ajoute un champ que personne n'a relu |
| API4 | `reason` n'a pas de longueur maximale | Un seul appel envoie des mégaoctets de texte |
| API5 | Le remboursement ne déclare pas de 403 | Personne ne sait comment il refuse un appelant sans droit |
| API6 | Le remboursement ne déclare pas de 429 | Un script demande des remboursements en boucle |
| API7 | Le remboursement prend une `callbackUrl` | Le serveur est poussé à appeler une adresse de votre réseau interne |
| API8 | Le serveur de production est en `http://` | Les jetons circulent en clair |
| API9 | Un second serveur n'a pas de description | Une ancienne version reste en ligne, oubliée |
| API10 | Un `$ref` est lu en `http://` | Quelqu'un change le schéma en chemin |

## 4. Corriger le contrat

Ces dix corrections sont des choix de conception, donc API Foundry vous les laisse. La version corrigée les fait toutes :

| Catégorie | Dans la version 1.0 |
| --- | --- |
| API1 | `orderId` est un UUID |
| API2 | `security` couvre tout le contrat |
| API3 | `additionalProperties: false` |
| API4 | `maxLength: 200` |
| API5, API6 | Les réponses 403 et 429 sont déclarées |
| API7 | L'appelant nomme un abonné enregistré à l'avance, à la place d'une adresse |
| API8, API9 | Chaque serveur est en `https://` et dit quel environnement il est |
| API10 | Le schéma est dans le contrat |

Importez-la :

```sh
curl -fsSLO https://raw.githubusercontent.com/SebastienDegodez/api-foundry.io/main/static/samples/order-api-1.0.yaml
curl -F "file=@order-api-1.0.yaml" "http://localhost:8585/api/artifact/upload?mainArtifact=true"
```

Cliquez encore sur **Lancer l'audit**, puis sur le type **Tous** et sur **Order API 1.0** dans la liste. Il ne reste aucun
constat.

![Order API 0.9 a deux erreurs et huit avertissements, Order API 1.0 n'en a aucun](../../../../../../static/img/fr/security-corrected.png)

## Ce que l'audit ne voit pas

L'audit lit le contrat. Il n'appelle jamais l'API. Un contrat sans constat peut cacher un service fragile : déclarer un 403
ne prouve pas que le code vérifie à qui appartient la commande. Gardez vos tests de sécurité.

## Et ensuite

- [Choisir les règles d'audit de votre équipe](../../guides/team/choose-audit-rules.md) : activer les règles de sécurité pour
  vos propres contrats.
- [Règles d'audit](../../references/audit-rules.md) : chercher ce que chaque règle trouve, et ce qu'elle laisse passer.
- [Auditer un contrat dans une pipeline](../../guides/automation/audit-a-contract.md) : arrêter un contrat qui a des erreurs
  avant son merge.
