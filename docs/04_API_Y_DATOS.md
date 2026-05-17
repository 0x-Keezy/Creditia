# 04 — API, datos y referencias

## Fair.Club

URLs revisadas:

- https://docs.fair.club/
- https://fair.club/developer

Información relevante extraída:

- Social Impact Score: usa IA para analizar X/Twitter, detectar si el usuario no es bot, analizar smart followers y verificar que no promueva proyectos malos/shill.
- Token Holder Score: analiza wallets para P&L, volumen de inversión y tiempo de hold.
- FAIR Score: combinación de Social Impact Score y Token Holder Score, máximo 3000 puntos.
- API: requiere headers X-Fair-Client-Id y X-Fair-Client-Secret.
- Endpoints visibles en captura: /social-impact, /token-holder, /profile o public-profile.

Ejemplo visible en captura:

```bash
curl -X GET "https://api.fair.club/api/fair/v1/public-profile/profile?handle=elonmusk"
```

Respuesta ejemplo visible:

```json
{
  "public_fair_score": 950,
  "social_score": 850,
  "public_trader_score": 100,
  "social_profile": {
    "handle": "elonmusk",
    "isVerified": true
  },
  "wallets": []
}
```

## Avalanche data

Fuentes MVP:

- Avalanche RPC: balance, tx count, logs.
- Glacier API: balances, tokens, transactions si disponible.
- Snowtrace: explorer/API opcional.

Métricas iniciales:

- Balance AVAX.
- tx_count.
- first/last activity.
- active days/months.
- contracts interacted.
- stablecoin/bluechip balance.
- interactions with lending/DEX.

## Fuentes futuras

- Arkham: clustering, intelligence de entidades, riesgo de contrapartes.
- DeBank: portfolio DeFi cross-chain.
- Cielo: wallet tracking, alerts, airdrop/farming patterns.
- Frontrun/ClipX: social reputation y smart followers.

## Normalización de Fair.Club

Fair.Club puede exponer distintos scores en escalas diferentes. Para el motor de CREDITSCORE todos los inputs deben normalizarse a 0-1000.

Ejemplos:

```text
normalizedFairScore = rawFairScore / 3000 * 1000
normalizedSocialImpact = rawSocialImpact / maxSocialImpact * 1000
normalizedTokenHolder = rawTokenHolder / maxTokenHolder * 1000
```

Si la escala exacta de un endpoint no está documentada, se debe guardar `providerStatus`, usar la escala observada con cautela y mostrar menor `confidence`.

## ProviderStatus

Cada cálculo debe indicar estado:

```json
{
  "fairclubProfile": "ok",
  "fairclubSocialImpact": "ok",
  "fairclubTokenHolder": "missing",
  "avalancheOnchain": "ok"
}
```

Si falta una fuente, el score no debe fallar; debe bajar confidence.
