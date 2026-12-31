---
title: "Envoyer du trafic depuis un OpenTelemetry Collector"
description: "Exporter les traces d'un environnement hors production vers API Foundry et rattacher chaque service à son contrat."
sidebar_position: 1
---

# Envoyer du trafic depuis un OpenTelemetry Collector

Laissez API Foundry observer un environnement hors production, pour comparer ses services à leurs contrats.

## Prérequis

- Un serveur API Foundry joignable sur le port 4318 (HTTP) ou 4317 (gRPC).
- Le jeton de trafic de votre espace d'équipe, donné par l'administrateur du serveur.
- Des services instrumentés avec OpenTelemetry, dont les spans serveur portent `http.request.method`, `url.path` et
  `http.response.status_code`.
- Un environnement hors production : API Foundry n'est pas fait pour le trafic de production.

## 1. Exporter les traces

Ajoutez un exporter à votre Collector. Le jeton désigne l'espace d'équipe qui garde le trafic :

```yaml
receivers:
  otlp:
    protocols:
      http:
        endpoint: 0.0.0.0:4318

processors:
  batch:
    send_batch_size: 2048
    send_batch_max_size: 2048

exporters:
  otlp_http/foundry:
    endpoint: https://foundry.example.com:4318
    headers:
      x-foundry-token: ${env:FOUNDRY_TEAM_TOKEN}

service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [batch]
      exporters: [otlp_http/foundry]
```

Masquez les données sensibles ici, avant leur départ. L'écran **Réglages** › **Sources** vous donne cette configuration avec l'adresse
de votre serveur et le retrait de l'en-tête d'autorisation.

## 2. Envoyer les corps

API Foundry lit les corps dans les attributs de span `http.request.body.content` et `http.response.body.content`. Si vos
services les écrivent ailleurs, nommez ces attributs dans `.foundry/config.yaml` :

```yaml
traffic:
  bodyAliases:
    response:
      - response_body
```

Sans corps, un appel est gardé et compté, mais il est incomplet.

## 3. Vérifier la réception

Ouvrez **Réglages** › **Sources**. L'état passe de **En attente de trafic** à **Réception en cours**.

## 4. Rattacher chaque service à son contrat

Un service nommé comme son API est rattaché seul : `api-pastry` trouve API Pastry. Pour les autres, ajoutez une ligne à
`.foundry/mappings.yaml` :

```yaml
traffic:
  - service: orders-svc
    api: Order API
    version: "1.3"
```

## En cas de problème

### Le Collector reçoit un 401

L'en-tête `x-foundry-token` manque, ou sa valeur n'est pas un jeton donné par l'administrateur.

### Le Collector reçoit un 503

Votre espace d'équipe a coupé sa réception : `traffic.enabled: false` dans `.foundry/config.yaml`.

### Les appels arrivent mais n'atteignent aucun contrat

Leur service est listé comme non rattaché. Rattachez-le (étape 4). S'il n'a pas de contrat du tout,
[construisez-en un depuis son trafic](../../tutorials/discover-your-apis/contract-from-traffic.md).

## Et ensuite

- [Quand le contrat et le trafic divergent](../../explanations/contract-and-traffic.md)
