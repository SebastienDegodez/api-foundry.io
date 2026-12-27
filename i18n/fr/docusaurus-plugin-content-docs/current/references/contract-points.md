---
title: "Points d'un contrat"
description: "La grille des points d'un contrat : chaque critère avec ses points, sa raison, sa preuve et sa vérification."
sidebar_position: 5
---

# Points d'un contrat

La grille qui note chaque contrat OpenAPI du catalogue, pour les agents et pour les humains. Elle est la même pour toutes les
API, et aucun réglage ne la change.

Un contrat peut gagner jusqu'à 140 points pour les agents et 110 pour les humains. Un critère qui n'a rien à juger sort du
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

### Comprendre

| Critère | Agents | Humains | Pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| Valeurs permises indiquées | 15 | non compté | Une règle écrite en toutes lettres passe inaperçue, et le résultat est faux sans erreur | [Essai sur 27 fournisseurs](https://arxiv.org/pdf/2609.00035) |
| Champs et paramètres décrits | 15 | 15 | La valeur d'un champ se choisit d'après sa description | [Descriptions améliorées](https://arxiv.org/pdf/2602.14878), [étude chez Microsoft](https://www.microsoft.com/en-us/research/?p=354776) |
| Opérations décrites | 10 | 15 | Ce texte décide de l'opération appelée | [Descriptions réécrites](https://arxiv.org/html/2602.20426), [étude chez Microsoft](https://www.microsoft.com/en-us/research/?p=354776) |
| Exemples conformes au contrat | 10 | 20 | Un exemple montre la forme exacte d'un appel | [Exemples ajoutés](https://arxiv.org/html/2503.14432v2), [étude chez Microsoft](https://www.microsoft.com/en-us/research/?p=354776) ; [une autre étude](https://arxiv.org/pdf/2602.14878) ne voit pas de perte pour les agents sans eux |
| Opérations avec un identifiant unique | 5 | non compté | Il devient souvent le nom de l'outil de l'agent | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operation-object) |
| API présentée | non compté | 10 | On sait à quoi sert l'API avant de la lire | [Étude chez Microsoft](https://www.microsoft.com/en-us/research/?p=354776) |

### Appeler sans surprise

| Critère | Agents | Humains | Pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| Réponse de succès décrite | 10 | 10 | On sait ce qui revient sans appeler | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#responses-object) |
| Adresse de serveur complète | 5 | non compté | Une adresse relative ou absente rend l'appel impossible | [Étude de 80 contrats](https://arxiv.org/html/2507.16044v4) |
| Méthodes HTTP bien employées | 5 | 5 | Un corps sur un GET peut être ignoré | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.1), [105 participants](https://link.springer.com/10.1007/s10664-023-10367-y) |
| Chemins sans verbe | non compté | 10 | Le chemin nomme la ressource, la méthode l'action | [105 participants](https://link.springer.com/10.1007/s10664-023-10367-y) |

### Se rattraper après une erreur

| Critère | Agents | Humains | Pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| Erreurs attendues déclarées | 10 | 10 | Sinon l'échec se découvre en production | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#responses-object) |
| Erreurs stables | 10 | non compté | La cause se lit dans un champ fixe, et l'appel est corrigé | [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457), [erreurs structurées](https://arxiv.org/html/2606.05037v1) |
| Idempotence | 5 | non compté | Un agent réessaie ; sans clé, il peut payer deux fois | [RFC 9110, § 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) |
| Limite d'appels annoncée | 5 | non compté | L'agent sait qu'il doit ralentir | [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585) |
| Suivi des traitements longs | 5 | non compté | Un `202` ne dit pas si le travail a réussi | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.3) |

### Agir en sécurité

| Critère | Agents | Humains | Pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| Authentification déclarée | 10 | 10 | Personne ne devine quel jeton envoyer | [Étude de 80 contrats](https://arxiv.org/html/2507.16044v4), [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#security-requirement-object) |
| Authentification sûre | 5 | non compté | Un secret dans une adresse finit dans les journaux | [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) |
| Droit précis pour chaque opération | 5 | non compté | Un jeton porte le minimum utile | [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) |
| Connexion chiffrée | 5 | non compté | Le jeton voyage à chaque appel | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-4.2.2), [OWASP](https://api-security.owasp.org/editions/2023/en/0x11-t10/) |

### Suivre l'évolution

| Critère | Agents | Humains | Pourquoi | Preuve |
| --- | --- | --- | --- | --- |
| Fin de vie annoncée | 5 | 5 | On quitte l'ancienne version avant son arrêt | [RFC 9745](https://www.rfc-editor.org/rfc/rfc9745), [fonctions dépréciées](https://arxiv.org/html/2406.09834v3) |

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

- Un champ compte une fois, là où il est déclaré, quel que soit le nombre d'opérations qui l'utilisent.
- La page note la version la plus récente que Microcks sert.
- Les callbacks, les webhooks et les champs des en-têtes de réponse ne sont pas lus.

## Bonus

Chacun donne 2 points. Son absence ne coûte rien, et le total ne dépasse jamais les points qu'un contrat peut gagner.

| Bonus | Pour | Donné quand | Preuve |
| --- | --- | --- | --- |
| Listes données par pages | Agents | chaque GET qui répond une liste prend une page, une limite ou un curseur | [AIP-158](https://google.aip.dev/158) |
| Essai à blanc d'un changement | Agents | une écriture prend `dryRun` ou `validateOnly` | [AIP-163](https://google.aip.dev/163) |
| Agir au nom d'une personne | Agents | un schéma a le flux authorization code | [RFC 6749](https://www.rfc-editor.org/rfc/rfc6749) |
| Protection contre l'écrasement | Agents | une réponse a `ETag` et une écriture prend `If-Match` | [RFC 9110, § 13](https://www.rfc-editor.org/rfc/rfc9110.html#section-13) |
| Délai avant de réessayer | Agents | une réponse a `Retry-After` | [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585) |
| Événements envoyés | Agents | le contrat a des webhooks ou des callbacks | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.1.md) |
| Liens entre opérations | Agents | une réponse a un lien OpenAPI | [OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#link-object) |
| Rythme des appels | Agents | une réponse a un en-tête `RateLimit` | [brouillon IETF](https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/) |
| Contact | Humains | `info.contact` a une adresse ou un lien | usage |
| Noms cohérents | Humains | les champs et les paramètres joignent leurs mots d'une seule façon | usage |
| Opérations rangées en groupes | Humains | chaque opération a un tag | usage |
| Serveurs décrits | Humains | chaque serveur a une description | usage |
| Authentification expliquée | Humains | chaque schéma de sécurité a une description | usage |
| Lien vers un guide | Humains | le document a `externalDocs` | usage |
| Licence ou conditions d'usage | Humains | `info` a une licence ou des conditions d'usage | usage |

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

Une API sans équipe propriétaire n'affiche pas de points. Une API d'événements, GraphQL ou gRPC non plus.

## Voir aussi

- [Gagner les points d'un contrat](../tutorials/check-your-contracts/earn-contract-points.md) : faire passer un contrat de
  56 % à 100 % sur l'exemple.
- [Ce que jugent les points d'un contrat](../explanations/what-the-points-judge.md) : comprendre quand un statut monte ou
  descend.
- [Règles d'audit](audit-rules.md) : chercher les règles que votre équipe peut choisir.
