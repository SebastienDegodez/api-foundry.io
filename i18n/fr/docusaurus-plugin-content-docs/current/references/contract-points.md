---
title: "Points d'un contrat"
description: "La grille des points d'un contrat : chaque critère avec ses points, sa raison, sa preuve et sa vérification."
sidebar_position: 5
---

# Points d'un contrat

La grille qui note chaque contrat OpenAPI et AsyncAPI du catalogue, pour les agents et pour les humains. Elle est la même pour toutes les
API, et aucun réglage ne la change.

Un contrat OpenAPI peut gagner jusqu'à 188 points pour les agents et 134 pour les humains ; les
[événements](#événements) ont leurs propres critères. Un critère qui n'a rien à juger sort du
total : une API en lecture seule n'a pas à prévoir l'idempotence.

## Statut

| Part des points | Agents | Humains |
| --- | --- | --- |
| 90 % et plus | Agentic native | Exemplaire |
| 75 à 89 % | Prête | Prête |
| 60 à 74 % | Presque prête | Presque prête |
| 40 à 59 % | Base | Base |
| Moins de 40 % | Pas prête | Pas prête |

Une limite retient le statut plus bas, quels que soient les points. La page nomme chacune de celles qui s'appliquent :

| Limite | Meilleur statut possible | Pour |
| --- | --- | --- |
| Une référence du contrat ne mène à rien | Pas prête | les deux |
| Un serveur est en `http` non chiffré, hors `localhost` | Base | les deux |
| Une création n'a pas de clé d'idempotence | Prête | agents |
| Moins de la moitié des points de « Erreurs stables » | Prête | agents |
| Une opération n'est pas décrite | Prête | humains |
| Moins de la moitié des contenus ont un exemple | Prête | humains |

## Critères

Un critère prouvé par un standard ou par une mesure vaut 5 points ou plus. Un critère qui repose sur un usage ou sur un
brouillon en vaut 2.

### Comprendre

| Critère | Agents | Humains | Pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| Valeurs permises indiquées | 15 | non compté | Une règle écrite en toutes lettres passe inaperçue, et le résultat est faux sans erreur | [Essai sur 27 fournisseurs](https://arxiv.org/pdf/2609.00035) |
| Champs et paramètres décrits | 15 | 15 | La valeur d'un champ se choisit d'après sa description | [Descriptions améliorées](https://arxiv.org/pdf/2602.14878), [étude chez Microsoft](https://www.microsoft.com/en-us/research/?p=354776) |
| Opérations décrites | 10 | 15 | Ce texte décide de l'opération appelée | [Descriptions réécrites](https://arxiv.org/html/2602.20426), [étude chez Microsoft](https://www.microsoft.com/en-us/research/?p=354776) |
| Exemples conformes au contrat | 10 | 20 | Un exemple montre la forme exacte d'un appel | [Exemples ajoutés](https://arxiv.org/html/2503.14432v2), [étude chez Microsoft](https://www.microsoft.com/en-us/research/?p=354776) ; [une autre étude](https://arxiv.org/pdf/2602.14878) ne voit pas de perte pour les agents sans eux |
| Opérations avec un identifiant unique | 5 | non compté | Il devient souvent le nom de l'outil de l'agent | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operation-object) |
| API présentée | non compté | 10 | On sait à quoi sert l'API avant de la lire | [Étude chez Microsoft](https://www.microsoft.com/en-us/research/?p=354776) |
| Résumé et description | 5 | 5 | Le résumé aide à choisir l'opération, la description aide à bien l'appeler | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operation-object), [Descriptions réécrites](https://arxiv.org/html/2602.20426) |
| OpenAPI 3.1 ou plus récent | 5 | non compté | Depuis la 3.1, les schémas sont ceux de JSON Schema, que les outils des agents lisent tels quels | [OpenAPI 3.1](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.1.md#schema-object) |
| Noms cohérents | non compté | 2 | Un nom se devine d'après les autres | usage |
| Opérations rangées en groupes | non compté | 2 | On trouve plus vite l'opération cherchée | usage |
| Lien vers un guide | non compté | 2 | Le guide explique ce que le contrat ne peut pas dire | usage |

### Appeler sans surprise

| Critère | Agents | Humains | Pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| Réponse de succès décrite | 10 | 10 | On sait ce qui revient sans appeler | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#responses-object) |
| Adresse de serveur complète | 5 | non compté | Une adresse relative ou absente rend l'appel impossible | [Étude de 80 contrats](https://arxiv.org/html/2507.16044v4) |
| Méthodes HTTP bien employées | 5 | 5 | Un corps sur un GET peut être ignoré | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.1), [105 participants](https://link.springer.com/10.1007/s10664-023-10367-y) |
| Chemins sans verbe | non compté | 10 | Le chemin nomme la ressource, la méthode l'action | [105 participants](https://link.springer.com/10.1007/s10664-023-10367-y) |
| Liens entre opérations | 5 | non compté | La réponse montre l'appel suivant | [OpenAPI, Link](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#link-object) |
| Listes données par pages | 2 | non compté | Une longue liste se lit morceau par morceau | [AIP-158](https://google.aip.dev/158) |
| Serveurs décrits | non compté | 2 | On sait quel serveur sert aux essais et lequel est le vrai | usage |

### Se rattraper après une erreur

| Critère | Agents | Humains | Pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| Erreurs attendues déclarées | 10 | 10 | Sinon l'échec se découvre en production | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#responses-object) |
| Erreurs stables | 10 | non compté | La cause se lit dans un champ fixe, et l'appel est corrigé | [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457), [erreurs structurées](https://arxiv.org/html/2606.05037v1) |
| Idempotence | 5 | non compté | Un agent réessaie ; sans clé, il peut payer deux fois | [RFC 9110, § 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) |
| Limite d'appels annoncée | 5 | non compté | L'agent sait qu'il doit ralentir | [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585) |
| Suivi des traitements longs | 5 | non compté | Un `202` ne dit pas si le travail a réussi | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.3) |
| Doublon prévu à la création | 5 | 5 | Après un doute, l'agent sait si la ressource existe déjà au lieu de la créer encore | [RFC 9110, § 15.5.10](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.10) |
| Délai avant de réessayer | 5 | non compté | L'agent sait combien de temps attendre | [RFC 9110, § 10.2.3](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.3), [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585) |
| Rythme des appels | 2 | non compté | L'agent règle son rythme avant d'être refusé | [brouillon IETF](https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/) |

### Agir en sécurité

| Critère | Agents | Humains | Pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| Authentification déclarée | 10 | 10 | Personne ne devine quel jeton envoyer | [Étude de 80 contrats](https://arxiv.org/html/2507.16044v4), [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#security-requirement-object) |
| Authentification sûre | 5 | non compté | Un secret dans une adresse finit dans les journaux | [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) |
| Droit précis pour chaque opération | 5 | non compté | Un jeton porte le minimum utile | [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) |
| Connexion chiffrée | 5 | non compté | Le jeton voyage à chaque appel | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-4.2.2), [OWASP](https://api-security.owasp.org/editions/2023/en/0x11-t10/) |
| Agir au nom d'une personne | 5 | non compté | L'agent agit avec les droits de la personne, pas avec les siens | [RFC 6749, § 4.1](https://www.rfc-editor.org/rfc/rfc6749#section-4.1) |
| Protection contre l'écrasement | 5 | non compté | Deux changements en même temps ne s'effacent pas | [RFC 9110, § 13](https://www.rfc-editor.org/rfc/rfc9110.html#section-13) |
| Essai à blanc d'un changement | 2 | non compté | L'agent vérifie un changement avant de le faire | [AIP-163](https://google.aip.dev/163) |
| Actions réversibles | 2 | non compté | Une erreur d'un agent peut être rattrapée | usage |
| Authentification expliquée | non compté | 2 | On sait comment obtenir un accès | usage |

### Suivre l'évolution

| Critère | Agents | Humains | Pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| Fin de vie annoncée | 5 | 5 | On quitte l'ancienne version avant son arrêt | [RFC 9745](https://www.rfc-editor.org/rfc/rfc9745), [fonctions dépréciées](https://arxiv.org/html/2406.09834v3) |
| Événements envoyés | 5 | non compté | On est prévenu sans interroger l'API en boucle | [OpenAPI, webhooks](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.1.md#fixed-fields) |
| Contact | non compté | 2 | On sait à qui poser une question | usage |
| Licence ou conditions d'usage | non compté | 2 | On sait ce qu'on a le droit de faire de l'API | usage |

## Comment chaque critère est vérifié

Les points suivent la part qui passe, arrondie vers le bas : 7 opérations sur 10 donnent 7 points sur 10.

| Critère | Ce qui est compté |
| --- | --- |
| Valeurs permises indiquées | Champs et paramètres au schéma précis : `enum`, `const`, `format`, `pattern`, `maxLength`, un nombre, un booléen, un objet avec ses propriétés, une liste de ceux-ci. Un contenu JSON sans schéma compte comme un champ de plus, non précis |
| Champs et paramètres décrits | Champs et paramètres avec une description, la leur ou celle de leur schéma |
| Opérations décrites | Opérations dont le `summary`, à défaut la `description`, n'est celui d'aucune autre, sans tenir compte de la casse ni de la ponctuation |
| Exemples conformes au contrat | Contenus des requêtes et des réponses avec un exemple, dont tous les exemples sont acceptés par le schéma |
| Opérations avec un identifiant unique | Opérations avec un `operationId` qu'aucune autre n'a |
| API présentée | `info.description` est présent |
| Réponse de succès décrite | Opérations avec une réponse `2xx` dont les contenus JSON ont un schéma ; le `200` d'un GET doit avoir un contenu |
| Adresse de serveur complète | Serveurs dont l'`url` commence par `http://` ou `https://`, leurs variables ayant une valeur par défaut |
| Méthodes HTTP bien employées | Opérations autres qu'un GET, un HEAD ou un DELETE avec un corps de requête |
| Chemins sans verbe | Opérations dont le chemin n'a pas de segment qui commence par le mot `get`, `create`, `update` ou `delete` |
| Erreurs attendues déclarées | Opérations qui déclarent chaque erreur attendue : `400` pour un corps avec des contraintes, `401` si l'opération est protégée, `403` si un droit est nommé, `404` si le chemin a un paramètre ; une plage comme `4XX` compte |
| Erreurs stables | Tous les points pour des erreurs en `application/problem+json`, la moitié pour un schéma commun |
| Idempotence | POST qui répondent `201` ou `202` avec un paramètre dont le nom contient `idempoten` |
| Limite d'appels annoncée | POST, PUT, PATCH et DELETE qui déclarent `429` ou `4XX` |
| Suivi des traitements longs | Réponses `202` avec un en-tête `Location` ou un lien OpenAPI |
| Authentification déclarée | Opérations avec un `security` qui nomme des schémas déclarés, ou `security: []` si l'opération est publique |
| Authentification sûre | Schémas de sécurité sans flux `password` ni `implicit`, et sans clé dans l'adresse |
| Droit précis pour chaque opération | Opérations sous OAuth 2.0 ou OpenID Connect qui nomment un scope |
| Connexion chiffrée | Adresses complètes en `https`, ou sur la machine elle-même (`localhost`, `127.0.0.1`) |
| Fin de vie annoncée | Opérations dépréciées avec un en-tête `Deprecation` ou `Sunset` sur une réponse |
| Résumé et description | Opérations avec un `summary` et une `description` différents |
| OpenAPI 3.1 ou plus récent | La version dans `openapi` est 3.1 ou plus récente |
| Noms cohérents | Tout ou rien : les champs et les paramètres joignent leurs mots d'une seule façon (`claimId`), hors en-têtes et cookies |
| Opérations rangées en groupes | Opérations avec un tag |
| Lien vers un guide | `externalDocs` a une adresse |
| Liens entre opérations | Une réponse a un lien OpenAPI ; demandé quand un POST répond `201` |
| Listes données par pages | GET qui répondent une liste et prennent une page, une limite ou un curseur |
| Serveurs décrits | Serveurs avec une description |
| Doublon prévu à la création | POST qui répondent `201` et déclarent `409` ou `4XX` |
| Délai avant de réessayer | Opérations qui déclarent `429` ou `503`, chacun avec `Retry-After` |
| Rythme des appels | Une réponse a un en-tête `RateLimit` ou `RateLimit-Policy` ; demandé quand un `429` est déclaré |
| Agir au nom d'une personne | Un schéma a le flux authorization code ; demandé quand il y a un schéma OAuth 2.0 |
| Protection contre l'écrasement | Une réponse a `ETag` et une écriture prend `If-Match` ; demandé quand il y a un PUT ou un PATCH |
| Essai à blanc d'un changement | Une écriture prend `dryRun` ou `validateOnly` |
| Actions réversibles | POST qui répondent `201` et dont la ressource a un DELETE, ou une opération juste en dessous comme `cancel`, `refund` ou `undo` |
| Authentification expliquée | Schémas de sécurité avec une description |
| Événements envoyés | Le contrat a des webhooks ou des callbacks ; demandé quand un `202` est déclaré |
| Contact | `info.contact` a une adresse ou un lien ; un nom seul ne compte pas |
| Licence ou conditions d'usage | `info` a une licence ou des conditions d'usage |

- Un champ compte une fois, là où il est déclaré, quel que soit le nombre d'opérations qui l'utilisent.
- La page note la version la plus récente que Microcks sert.
- Les callbacks, les webhooks et les champs des en-têtes de réponse ne sont pas lus.

## Événements

Un contrat AsyncAPI a sa propre grille : il n'a ni les erreurs ni les pages d'une API qu'on appelle. Il peut gagner jusqu'à
97 points pour les agents et 79 pour les humains, avec les mêmes statuts. Aucune étude sur les contrats d'événements n'a été
trouvée : presque tous les critères reposent sur la spécification.

| Critère | Agents | Humains | Pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| AsyncAPI 3 | 5 | 5 | Il dit clairement qui envoie et qui reçoit : avant, chaque outil le devinait selon le côté où il lisait le contrat | [AsyncAPI, operation](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#operationObjectAction) |
| Canaux décrits | 5 | 10 | On sait quel canal écouter sans demander à l'équipe | [AsyncAPI, channel](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#channelObjectDescription) |
| Messages expliqués | 10 | 10 | On choisit le bon message parmi ceux qui se ressemblent | [AsyncAPI, message](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#messageObject) |
| Contenus définis | 10 | 10 | Sans schéma, le contenu se découvre au premier message reçu | [AsyncAPI, payload](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#messageObjectPayload) |
| Champs décrits | 15 | 10 | La valeur d'un champ se comprend d'après sa description | [Descriptions améliorées](https://arxiv.org/pdf/2602.14878), mesuré sur des appels, pas sur des événements |
| Exemples conformes | 5 | 10 | Un exemple montre la forme exacte d'un message, sans en attendre un vrai | [Exemples ajoutés](https://arxiv.org/html/2503.14432v2), mesuré sur des appels, pas sur des événements |
| Opérations expliquées | 10 | 5 | On sait si l'application envoie ou reçoit, et pourquoi | [AsyncAPI, operation](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#operationObject) |
| Serveur complet | 5 | 5 | Sans adresse ou sans protocole, rien ne peut se connecter | [AsyncAPI, server](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#serverObject) |
| Format du contenu | 5 | non compté | Le contenu se lit avec le bon format au lieu d'être deviné | [AsyncAPI, default content type](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#defaultContentTypeString) |
| Réglages du protocole | 2 | non compté | Une clé ou une file oubliée change l'ordre ou la livraison des messages | [AsyncAPI, bindings](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#definitionsBindings) |
| Messages suivis | 5 | non compté | On retrouve la réponse à un message, et on suit une panne de bout en bout | [AsyncAPI, correlation](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#correlationIdObject) |
| Doublons reconnus | 5 | non compté | Un même message peut être livré deux fois : son identifiant évite de le traiter deux fois | [CloudEvents](https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md#id) |
| Accès déclaré | 10 | 10 | Personne ne devine quel compte utiliser | [AsyncAPI, security](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#serverObjectSecurity) |
| Connexion chiffrée | 5 | non compté | Le compte et les messages traversent le réseau : sans chiffrement, ils peuvent être lus | [AsyncAPI, protocol](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#serverObjectProtocol) |
| Contact | non compté | 2 | On sait à qui poser une question | usage |
| Licence ou conditions d'usage | non compté | 2 | On sait ce qu'on a le droit de faire des événements | usage |

| Critère | Ce qui est compté |
| --- | --- |
| AsyncAPI 3 | La version dans `asyncapi` est 3.0 ou plus récente ; un contrat en AsyncAPI 2 ne perd que ces points |
| Canaux décrits | Canaux avec une description |
| Messages expliqués | Messages avec un `name` ou un `title`, et un `summary` ou une `description` |
| Contenus définis | Messages dont le `payload` a un schéma qui dit quelque chose |
| Champs décrits | Champs des contenus et des en-têtes avec une description (`doc` en Avro) |
| Exemples conformes | Messages avec un exemple, tous acceptés par le schéma |
| Opérations expliquées | Opérations avec un `summary` ou une `description`, et une `action` en AsyncAPI 3 |
| Serveur complet | Un serveur a un `host` (`url` en AsyncAPI 2) et un `protocol`, ses variables ayant une valeur par défaut |
| Format du contenu | Messages avec un `contentType`, ou un `defaultContentType` pour tous |
| Réglages du protocole | Un serveur, un canal, une opération ou un message a des `bindings` qui règlent quelque chose |
| Messages suivis | Messages avec un `correlationId` qui dit sa `location` |
| Doublons reconnus | Messages avec un identifiant dans leurs en-têtes (`id`, `event-id`, `message-id`…), ou au format CloudEvents |
| Accès déclaré | Serveurs dont le `security` nomme des schémas déclarés, ou `security: []` si le serveur est ouvert |
| Connexion chiffrée | Serveurs dont le protocole est toujours chiffré (`kafka-secure`, `amqps`, `mqtts`…), ou sur la machine elle-même |
| Contact | `info.contact` a une adresse ou un lien |
| Licence ou conditions d'usage | `info` a une licence ou des conditions d'usage |

| Limite | Meilleur statut possible | Pour |
| --- | --- | --- |
| Une référence du contrat ne mène à rien | Pas prête | les deux |
| Un serveur a un protocole non chiffré | Base | les deux |
| Un message n'a pas de schéma de son contenu | Prête | agents |

Ce que Foundry et Microcks ajoutent n'est pas compté pour une API d'événements.

## Ce que Foundry et Microcks ajoutent

Un total à part, sous la note : **Avec Foundry et Microcks**. Il est le même pour les agents et pour les humains, et il ne
change ni les points du contrat ni le statut.

| Besoin | Points | Ce qui est compté |
| --- | --- | --- |
| Un mock répond pour chaque opération | 10 | Les opérations avec au moins un exemple dans Microcks |
| Exemples relus par une personne pour chaque opération | 10 | Les opérations avec un exemple relu par une personne, livré par une pull request mergée et importé dans Microcks. Un exemple accepté automatiquement n'est pas relu |
| Contrat comparé au trafic observé | 10 | Tout ou rien : chaque écart est accepté, ou corrigé et absent des appels récents |
| Changements signalés depuis la version précédente | 5 | Tout ou rien : API Foundry a comparé la version avec celle d'avant |
| Équipe propriétaire connue | 5 | Une équipe possède l'API |
| Client typé | 5 | Un dépôt SDK est relié à l'API |

Une API peut y gagner 45 points, ou 40 sans version précédente. La carte du catalogue montre aussi ce total.

## Qui lit quoi

| Lecteur | Ce qu'il lit |
| --- | --- |
| L'équipe propriétaire, et ses agents | Les deux totaux, les points de chaque famille et de chaque critère, quoi corriger, pourquoi la note a bougé, et ce qu'ajoute chaque besoin |
| Les autres personnes de l'entreprise, et leurs agents | Les deux totaux avec leur statut, les points de chaque famille, quand et pourquoi ils ont bougé, et le total de ce que Foundry et Microcks ajoutent, avec les dates où il a bougé |
| Une entreprise partenaire, un visiteur non connecté | Rien |

Une API sans équipe propriétaire n'affiche pas de points. Une API GraphQL ou gRPC non plus.

## Quand les points sont comptés

| Moment | Ce qui se passe |
| --- | --- |
| Un nouveau contrat est dans Microcks | Le prochain passage du catalogue le voit, dix minutes plus tard au maximum par défaut, et le note. Personne n'a besoin d'ouvrir la page |
| Le calcul échoue | API Foundry réessaie après 5, 10, 15 et 30 minutes. La page dit que les points affichés sont ceux de l'ancien contrat |
| Il échoue cinq fois | La page le dit, et l'équipe propriétaire peut cliquer sur **Relancer** |
| Avant l'import | `foundry score` et l'outil `score_contract` notent un fichier, sans rien garder |

## Voir aussi

- [Gagner les points d'un contrat](../tutorials/check-your-contracts/earn-contract-points.md) : faire passer un contrat de
  46 % à 92 % sur l'exemple.
- [Ce que jugent les points d'un contrat](../explanations/what-the-points-judge.md) : comprendre quand un statut monte ou
  descend.
- [Règles d'audit](audit-rules.md) : chercher les règles que votre équipe peut choisir.
