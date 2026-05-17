# 02 — Modelo de Scoring Crediticio

## Output principal

Score final: 0 a 1000.

Bandas:

| Score | Segmento | Interpretación |
|---:|---|---|
| 850-1000 | Prime | Muy confiable |
| 750-849 | Strong | Bajo riesgo |
| 650-749 | Good | Riesgo moderado |
| 550-649 | Watchlist | Riesgo medio-alto |
| 400-549 | High Risk | Riesgo alto |
| 0-399 | Reject | No apto salvo colateral completo |

## Fórmula final

credit_score = clamp(
  0.70 * wallet_score +
  0.20 * social_score +
  0.10 * ecosystem_score -
  red_flag_penalties +
  positive_reputation_bonus,
  0,
  1000
)

## Wallet Score — 70%

Variables:

| Variable | Peso dentro de Wallet Score |
|---|---:|
| Edad de wallet | 10% |
| Continuidad de actividad | 7% |
| Volumen histórico ajustado | 10% |
| Frecuencia de transacciones | 5% |
| Diversidad de protocolos | 8% |
| Diversidad de activos | 4% |
| Préstamos repagados | 15% |
| Historial de liquidaciones | 12% |
| Estabilidad de holdings | 8% |
| P&L histórico | 5% |
| Rug exposure | 5% |
| Smart money interactions | 6% |
| Airdrop farming / wallet hopping | 5% |

## Social Score — 20%

Variables:

| Variable | Peso dentro de Social Score |
|---|---:|
| Edad de cuenta X | 15% |
| Verificación / vínculo wallet-social | 10% |
| Bot likelihood inverso | 20% |
| Smart followers | 15% |
| Calidad de engagement | 15% |
| Reputación comunitaria | 15% |
| Consistencia wallet-social | 10% |

## Ecosystem Score — 10%

Variables:

| Variable | Peso |
|---|---:|
| Fair.Club Social Impact Score | 25% |
| Fair.Club Token Holder Score | 25% |
| DAO/governance reputation | 15% |
| Attestations/credentials | 15% |
| Avalanche activity score | 20% |

## Red flags críticas

Estas pueden provocar rechazo automático o colateral completo:

- Default previo.
- Alta probabilidad sybil > 0.85.
- Wallet sancionada o exposición ilícita fuerte.
- Bot social extremo > 0.90.
- Liquidación reciente grave.
- Wallet nueva con volumen anormal.

## Red flags medias

- Liquidación en últimos 90 días.
- Airdrop farming probable.
- Alta concentración en memecoins.
- Social account muy nueva.
- Engagement sospechoso.
- Rug exposure recurrente.

## Bonos positivos

- 3+ préstamos repagados sin retrasos.
- 12+ meses de actividad continua.
- 24+ meses sin liquidaciones.
- Proof of personhood o wallet-social verificado.
- DAO role verificado.
- Fair.Club alto.
- Actividad Avalanche consistente.

## Mapping a decisiones de crédito

| Score | LTV máx. | APR sugerido | Límite inicial | Colateral | Decisión |
|---:|---:|---:|---:|---|---|
| 850-1000 | 75%-85% | 5%-8% | Alto | Parcial | Auto-aprobación |
| 750-849 | 65%-75% | 8%-11% | Medio-alto | Parcial | Auto-aprobación |
| 650-749 | 50%-65% | 11%-16% | Medio | Parcial/alto | Condicional |
| 550-649 | 35%-50% | 16%-24% | Bajo | Alto | Manual review |
| 400-549 | 20%-35% | 24%-35% | Muy bajo | Muy alto | Conservador |
| 0-399 | 0%-20% | 35%+ | Mínimo | 100%+ | Rechazo/fully collateralized |

## Fórmula APR

apr = base_apr + risk_spread + volatility_spread + liquidity_spread - reputation_discount

risk_spread = (1000 - credit_score) / 1000 * 25%

Ejemplo: score 800, base 5%, volatility 2%, discount 1%:
APR = 5% + 5% + 2% - 1% = 11%.

## Fórmula LTV

ltv = min_ltv + (credit_score / 1000) * (max_ltv - min_ltv)

Luego se ajusta por red flags.

## Sybil Risk Engine

sybil_risk_score =
  0.25 * funding_graph_risk +
  0.20 * temporal_similarity_risk +
  0.15 * amount_similarity_risk +
  0.15 * behavioral_similarity_risk +
  0.15 * social_mismatch_risk +
  0.10 * abandonment_risk

Acciones:

| Sybil risk | Acción |
|---:|---|
| 0.00-0.30 | Sin restricción |
| 0.31-0.50 | Penalización leve |
| 0.51-0.70 | Penalización media + límite reducido |
| 0.71-0.85 | Manual review + colateral alto |
| 0.86-1.00 | Rechazo |

## Principios de fairness

- No usar atributos protegidos.
- No penalizar pobreza directamente.
- Usar logaritmos para volumen.
- Premiar comportamiento, estabilidad y repago.
- Separar “sin datos” de “mal actor”.
- Mostrar explicaciones y acciones de mejora.
