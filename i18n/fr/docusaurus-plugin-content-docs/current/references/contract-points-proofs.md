---
title: "Preuves des points d'un contrat"
description: "Chaque source derrière un critère : sa référence complète, le passage utile et ses limites."
sidebar_position: 6
---

# Preuves des points d'un contrat

Chaque critère des [points d'un contrat](contract-points.md) qui vaut 5 points ou plus repose sur une étude ou sur un standard.
Cette page garde sa référence complète et le passage utile : la preuve reste, même si un lien casse.

Les passages sont cités mot pour mot, en anglais. Les sources ont été lues le 27 décembre 2026.

## Études

### Règles écrites en toutes lettres {#silent-failure}

Zongrong Li, Shengkun Ye, Feiyou Guo, Zuoyou Dang. *SilentProbe: Measuring Silent Failure in Production APIs Used as Agent Tools*. arXiv:2609.00035v1, 29 août 2026. [Source](https://arxiv.org/pdf/2609.00035)

> silent failure occurs in 0 of 111 machinecheckable parameters and 44 of 61 prose-only ones

- **Constat** : Une règle écrite seulement en toutes lettres a été enfreinte sans aucune erreur 44 fois sur 61, une règle du schéma jamais.
- **Limite** : 27 fournisseurs ; pas encore relue par d'autres chercheurs.
- **Critères** : Valeurs permises indiquées

### Descriptions améliorées {#improved-descriptions}

Mohammed Mehedi Hasan, Hao Li, Gopi Krishnan Rajbahadur, Bram Adams, Ahmed E. Hassan. *Model Context Protocol (MCP) Tool Descriptions Are Smelly!* arXiv:2602.14878v3, 31 mai 2026. [Source](https://arxiv.org/pdf/2602.14878)

> improves task success rates by a median of 5.85 percentage points

- **Constat** : De meilleures descriptions font réussir plus souvent les agents.
- **Limite** : Les agents font aussi 67,46 % d'étapes en plus. La même étude ne trouve pas de perte significative quand les exemples sont retirés. Mesuré sur des outils d'agents, pas sur des événements.
- **Critères** : Champs et paramètres décrits, Champs décrits

### Descriptions réécrites {#rewritten-descriptions}

Ruocheng Guo, Kaiwen Dong, Xiang Gao, Kamalika Das. *Learning to Rewrite Tool Descriptions for Reliable LLM-Agent Tool Use*. arXiv:2602.20426v2, 29 avril 2026. [Source](https://arxiv.org/html/2602.20426)

> On multi-step queries (G2+G3), Trace-Free+ achieves 44.6 QL, improving over D0 by 11.1 points.

- **Constat** : Avec des descriptions réécrites, les demandes en plusieurs étapes qui réussissent passent de 33,5 à 44,6 sur 100.
- **Limite** : Descriptions réécrites par un modèle entraîné, pas par une équipe.
- **Critères** : Opérations décrites, Résumé et description

### Exemples ajoutés {#added-examples}

Wei Fang, Yang Zhang, Kaizhi Qian, James Glass, Yada Zhu. *Play2Prompt: Zero-shot Tool Instruction Optimization for LLM Agents via Tool Play*. arXiv:2503.14432v2, 12 juin 2025. [Source](https://arxiv.org/html/2503.14432v2)

> combining both consistently achieves the best results

- **Constat** : Tableau 3, premier banc d'essai, exemples seuls : de 85,9 à 90,8, de 90,8 à 92,7 et de 87,0 à 91,9 sur trois modèles, soit 1,9 à 4,9 points de plus.
- **Limite** : « Both » désigne les descriptions et les exemples. Les résultats sont partagés : l'étude [descriptions améliorées](#improved-descriptions) ne voit pas de perte sans exemples. Pas mesuré sur des événements.
- **Critères** : Exemples conformes au contrat, Exemples conformes

### Étude de 80 contrats {#eighty-contracts}

Meriem Mastouri, Emna Ksontini, Amine Barrak, Wael Kessentini. *From REST to MCP: An Empirical Study of API Wrapping and Automated Server Generation for LLM Agents*. arXiv:2507.16044v4, 6 avril 2026. [Source](https://arxiv.org/html/2507.16044v4)

> (A) Incorrect or missing security schemes […] (B) Malformed or relative base URLs

- **Constat** : Ce sont deux des causes d'échec trouvées quand des contrats deviennent des outils pour les agents.
- **Limite** : Nous n'avons pas trouvé la part de chaque cause.
- **Critères** : Adresse de serveur complète, Authentification déclarée

### Erreurs structurées {#structured-errors}

Arquimedes Canedo, Grama Chethan. *Self-Reflective APIs: Structure Beats Verbosity for AI Agent Recovery*. arXiv:2606.05037v1, juin 2026. [Source](https://arxiv.org/html/2606.05037v1)

> The Verbose-vs-Reflective gap is wide on Anthropic (+36.7 to +40.0pp) and narrow on gpt-4o-mini (+13.3pp)

- **Constat** : Tableau 2 : avec des erreurs structurées, la réussite passe de 60,0 à 96,7 % sur un modèle et de 46,7 à 86,7 % sur un autre.
- **Limite** : Bien plus faible sur le troisième modèle. Le format est proche de celui de la RFC 9457, pas identique.
- **Critères** : Erreurs stables

### Fonctions dépréciées {#deprecated-functions}

Chong Wang, Kaifeng Huang, Jian Zhang, Yebo Feng, Lyuye Zhang, Yang Liu, Xin Peng. *LLMs Meet Library Evolution: Evaluating Deprecated API Usage in LLM-based Code Completion*. arXiv:2406.09834v3, 13 février 2025. [Source](https://arxiv.org/html/2406.09834v3)

> ranges from 25% to 38%

- **Constat** : C'est la part de fonctions dépréciées parmi celles que proposent les assistants de code.
- **Limite** : Mesuré sur des fonctions de bibliothèques, pas sur des appels d'API. Le tableau de l'étude s'arrête à 37,4 %.
- **Critères** : Fin de vie annoncée

### Apprendre en essayant {#learning-by-trial}

Boshi Wang, Hao Fang, Jason Eisner, Benjamin Van Durme, Yu Su. *LLMs in the Imaginarium: Tool Learning through Simulated Trial and Error*. arXiv:2403.04746v1, mars 2024. [Source](https://arxiv.org/html/2403.04746v1)

> exploration without execution feedback could give a notable amount of ill-formed examples

- **Constat** : Tableau 2 : sans la réponse de l'API, les appels corrects tombent de 73,3 à 50,5 %.
- **Limite** : Dans l'étude, l'API répondait vraiment ; l'effet d'un mock n'est pas mesuré.
- **Critères** : Un mock répond pour chaque opération

### Étude chez Microsoft {#learning-obstacles}

Martin P. Robillard, Robert DeLine. *A field study of API learning obstacles*. Empirical Software Engineering 16, pages 703-732, 2011. DOI 10.1007/s10664-010-9150-8. [Source](https://www.microsoft.com/en-us/research/publication/field-study-api-learning-obstacles/)

> documentation of intent; code examples; matching APIs with scenarios; penetrability of the API; and format and presentation

- **Constat** : Les cinq facteurs qui comptent dans la documentation d'une API, d'après plus de 440 développeurs. Les obstacles les plus sévères viennent de la documentation.
- **Limite** : Porte sur des bibliothèques de code, avant les API web d'aujourd'hui.
- **Critères** : Champs et paramètres décrits, Opérations décrites, Exemples conformes au contrat, API présentée

### 105 participants {#rest-rules}

Justus Bogner, Sebastian Kotstein, Timo Pfaff. *Do RESTful API design rules have an impact on the understandability of Web APIs?* Empirical Software Engineering 28, article 132, 2023. DOI 10.1007/s10664-023-10367-y. [Source](https://link.springer.com/article/10.1007/s10664-023-10367-y)

> For 11 of 12 rules, we identified a significant negative impact on understandability for the violation treatment.

- **Constat** : Des règles enfreintes rendent une API plus dure à comprendre. Le verbe dans le chemin a l'effet le plus fort de son groupe (d de Cohen de 2,17).
- **Limite** : Mesuré sur des personnes, pas sur des agents.
- **Critères** : Méthodes HTTP bien employées, Chemins sans verbe

### Réponses longues {#long-responses}

Kiran Kate, Tejaswini Pedapati, Kinjal Basu, Yara Rizk, Vijil Chenthamarakshan, Subhajit Chaudhury, Mayank Agarwal, Ibrahim Abdelaziz. *LongFuncEval: Measuring the effectiveness of long context models for function calling*. arXiv:2505.10570v1, 30 avril 2025. [Source](https://arxiv.org/abs/2505.10570)

> a 7% to 91% degradation in answer retrieval as the tool responses length increases

- **Constat** : Plus la réponse d'un outil est longue, moins un agent y trouve la bonne information.
- **Limite** : La perte dépend beaucoup du modèle. 10 000 tokens est la plus petite taille essayée, pas un seuil de rupture prouvé.
- **Alerte** : Abaisser le maximum des pages trop longues

## Standards

### OpenAPI {#openapi}

OpenAPI Initiative. *OpenAPI Specification*, 3.0.3 (20 février 2020) et 3.1.1 (24 octobre 2024).

| Endroit | Passage | Critères |
| --- | --- | --- |
| [3.0.3, Operation](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operation-object) | A short summary of what the operation does. […] A verbose explanation of the operation behavior. | Résumé et description |
| [3.0.3, Operation](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operation-object) | The id MUST be unique among all operations described in the API. | Opérations avec un identifiant unique |
| [3.0.3, Responses](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#responses-object) | documentation is expected to cover a successful operation response and any known errors | Réponse de succès décrite, Erreurs attendues déclarées |
| [3.0.3, Data types](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#data-types) | As defined by `full-date` - RFC3339 | Dates avec leur format |
| [3.0.3, Link](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#link-object) | The `Link object` represents a possible design-time link for a response. | Liens entre opérations |
| [3.0.3, Operation](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operation-object) | A declaration of which security mechanisms can be used for this operation. | Authentification déclarée |
| [3.1.1, Schema](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.1.md#schema-object) | This object is a superset of the JSON Schema Specification Draft 2020-12. | OpenAPI 3.1 ou plus récent |
| [3.1.1, OpenAPI](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.1.md#fixed-fields) | The incoming webhooks that MAY be received as part of this API | Événements envoyés |

### AsyncAPI {#asyncapi}

AsyncAPI Initiative. *AsyncAPI Specification*, 3.1.0.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [Operation](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#operationObjectAction) | Use `send` when it's expected that the application will send a message to the given `channel`, and `receive` when the application should expect receiving messages | AsyncAPI 3, Opérations expliquées |
| [Channel](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#channelObjectDescription) | An optional description of this channel. | Canaux décrits |
| [Message](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#messageObject) | Describes a message received on a given channel and operation. | Messages expliqués |
| [Message, payload](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#messageObjectPayload) | Definition of the message payload. | Contenus définis |
| [Server](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#serverObject) | This object is used to capture details such as URIs, protocols and security configuration. | Serveur complet |
| [Server, protocol](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#serverObjectProtocol) | The protocol this server supports for connection. | Connexion chiffrée |
| [Server, security](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#serverObjectSecurity) | A declaration of which security schemes can be used with this server. | Accès déclaré |
| [Default content type](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#defaultContentTypeString) | A string representing the default content type to use when encoding/decoding a message's payload. | Format du contenu |
| [Bindings](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#definitionsBindings) | a mechanism to define protocol-specific information | Réglages du protocole |
| [Correlation ID](https://github.com/asyncapi/spec/blob/v3.1.0/spec/asyncapi.md#correlationIdObject) | An object that specifies an identifier at design time that can used for message tracing and correlation. | Messages suivis |

### CloudEvents {#cloudevents}

Cloud Native Computing Foundation. *CloudEvents Specification*.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [id](https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md#id) | Consumers MAY assume that Events with identical `source` and `id` are duplicates. | Doublons reconnus |

### RFC 9110 {#rfc-9110}

R. Fielding, M. Nottingham, J. Reschke. *HTTP Semantics*. RFC 9110, juin 2022.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [§ 9.3.1](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.1) | content received in a GET request has no generally defined semantics | Méthodes HTTP bien employées |
| [§ 9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) | A client SHOULD NOT automatically retry a request with a non-idempotent method unless it has some means to know that the request semantics are actually idempotent | Idempotence |
| [§ 15.3.3](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.3.3) | the request has been accepted for processing, but the processing has not been completed | Suivi des traitements longs |
| [§ 15.5.10](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.10) | the request could not be completed due to a conflict with the current state of the target resource | Doublon prévu à la création |
| [§ 10.2.3](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.3) | to indicate how long the user agent ought to wait before making a follow-up request | Délai avant de réessayer |
| [§ 4.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-4.2.2) | A client MUST ensure that its HTTP requests for an "https" resource are secured, prior to being communicated | Connexion chiffrée |
| [§ 13](https://www.rfc-editor.org/rfc/rfc9110.html#section-13) | to prevent the "lost update" problem: one client accidentally overwriting the work of another client that has been acting in parallel | Protection contre l'écrasement |

### RFC 9457 {#rfc-9457}

M. Nottingham, E. Wilde, S. Dalal. *Problem Details for HTTP APIs*. RFC 9457, juillet 2023.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [§ 1](https://www.rfc-editor.org/rfc/rfc9457) | cannot always convey enough information about errors to be helpful | Erreurs stables |

### RFC 9700 {#rfc-9700}

T. Lodderstedt, J. Bradley, A. Labunets, D. Fett. *Best Current Practice for OAuth 2.0 Security*. RFC 9700, janvier 2025.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) | The resource owner password credentials grant [RFC6749] MUST NOT be used. | Authentification sûre |
| [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) | Clients MUST NOT pass access tokens in a URI query parameter | Authentification sûre |
| [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) | The privileges associated with an access token SHOULD be restricted to the minimum required | Droit précis pour chaque opération |

### RFC 6749 {#rfc-6749}

D. Hardt. *The OAuth 2.0 Authorization Framework*. RFC 6749, octobre 2012.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [Abstract](https://www.rfc-editor.org/rfc/rfc6749#section-4.1) | enables a third-party application to obtain limited access to an HTTP service | Agir au nom d'une personne |

### RFC 6585 {#rfc-6585}

M. Nottingham, R. Fielding. *Additional HTTP Status Codes*. RFC 6585, avril 2012.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [§ 4](https://www.rfc-editor.org/rfc/rfc6585) | the user has sent too many requests in a given amount of time ("rate limiting") | Limite d'appels annoncée |
| [§ 4](https://www.rfc-editor.org/rfc/rfc6585) | MAY include a Retry-After header indicating how long to wait before making a new request | Délai avant de réessayer |

### RFC 9745 {#rfc-9745}

S. Dalal, E. Wilde. *The Deprecation HTTP Response Header Field*. RFC 9745, mars 2025.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [Abstract](https://www.rfc-editor.org/rfc/rfc9745) | The Deprecation HTTP response header field is used to signal to consumers of a resource | Fin de vie annoncée |

### RFC 3339 {#rfc-3339}

G. Klyne, C. Newman. *Date and Time on the Internet: Timestamps*. RFC 3339, juillet 2002.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [§ 1](https://www.rfc-editor.org/rfc/rfc3339) | Date and time formats cause a lot of confusion and interoperability problems on the Internet. | Dates avec leur format |

### OWASP {#owasp}

OWASP. *API Security Top 10*, 2023, API4:2023 Unrestricted Resource Consumption et API8:2023 Security Misconfiguration.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [API4:2023](https://github.com/OWASP/API-Security/blob/master/editions/2023/en/0xa4-unrestricted-resource-consumption.md) | An API is vulnerable if at least one of the following limits is missing […] Number of records per page to return in a single request-response | Alerte : Écrire le maximum de chaque liste |
| [API8:2023](https://github.com/OWASP/API-Security/blob/master/editions/2023/en/0xa8-security-misconfiguration.md) | Transport Layer Security (TLS) is missing | Connexion chiffrée |

## Usages et brouillons

Ils prouvent moins qu'un standard : le critère vaut 2 points.

### AIP-158 {#aip-158}

Google. *API Improvement Proposal 158: Pagination*, 2019.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [AIP-158](https://google.aip.dev/158) | it is important that collections be paginated | Listes données par pages, Une seule façon de paginer |

### AIP-163 {#aip-163}

Google. *API Improvement Proposal 163: Change validation*, 2019.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [AIP-163](https://google.aip.dev/163) | a user wants to validate an intended change to see what the result will be before actually making the change | Essai à blanc d'un changement |

### Azure OpenAI {#azure-openai}

Microsoft. *Structured outputs*, Azure OpenAI documentation, lue le 28 décembre 2026.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [Nesting depth](https://learn.microsoft.com/azure/foundry/openai/how-to/structured-outputs#json-schema-support-and-limitations) | A schema can have up to 100 object properties total, with up to five levels of nesting. | Alerte : Alléger les envois trop gros |

### RateLimit {#ratelimit-draft}

R. Polli, A. Martinez Ruiz, D. Miller. *RateLimit header fields for HTTP*. draft-ietf-httpapi-ratelimit-headers-12, 20 novembre 2026.

| Endroit | Passage | Critères |
| --- | --- | --- |
| [Abstract](https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/) | This document defines the RateLimit-Policy and RateLimit HTTP header fields for servers to advertise their quota policies | Rythme des appels |

Les critères marqués « usage » dans la grille n'ont pas de preuve. Ils valent 2 points.

## Voir aussi

- [Points d'un contrat](contract-points.md) : chercher les points et la vérification de chaque critère.
- [Ce que jugent les points d'un contrat](../explanations/what-the-points-judge.md) : comprendre quand un statut monte ou
  descend.
