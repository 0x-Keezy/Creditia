# CREDITSCORE

CREDITSCORE es una propuesta/MVP para la hackathon de Avalanche: una capa de reputación crediticia portable que combina señales on-chain de una wallet con reputación social de X/Fair.Club para evaluar riesgo crediticio sin depender de historial bancario tradicional.

Tagline: Portable credit reputation for Avalanche.

## Problema

En DeFi el crédito suele estar sobrecolateralizado porque los protocolos no confían en una wallet: una persona puede abandonar una wallet, crear otra y evadir historial negativo. El resultado es que buenos usuarios pagan el mismo coste de capital que usuarios riesgosos, y los protocolos no pueden segmentar riesgo de forma granular.

## Solución

CREDITSCORE genera un Credit Confidence Score con tres salidas:

1. Score 0-1000.
2. Banda de riesgo: Prime, Strong, Good, Watchlist, High Risk, Reject.
3. Reason codes explicables para que un protocolo de lending ajuste LTV, APR, límite y colateral.

El score combina:

- Wallet Reputation: edad, actividad, protocolos usados, historial de lending, liquidaciones, estabilidad, P&L, rug exposure, sybil/wallet hopping.
- Social Reputation: X/Fair.Club, smart followers, social impact, bot likelihood, edad de cuenta, engagement y consistencia wallet-social.
- Avalanche Ecosystem: actividad en Avalanche, badge/attestation en Fuji, potencial integración con protocolos DeFi.

## Categorías de hackathon a las que apunta

- Crédito Descentralizado.
- Analítica y Scoring Crediticio On-Chain.

## Entregables incluidos en esta carpeta

- docs/00_BRIEF_PARA_SOCIO.md: documento principal para compartir con un socio.
- docs/01_PROPUESTA_HACKATHON.md: narrativa, pitch y encaje con criterios de evaluación.
- docs/02_MODELO_SCORING.md: variables, pesos, fórmula y mapping a crédito.
- docs/03_ARQUITECTURA_MVP.md: arquitectura técnica del MVP sobre Avalanche.
- docs/04_API_Y_DATOS.md: integración Fair.Club y fuentes de datos.
- docs/05_PLAN_IMPLEMENTACION.md: plan de implementación por fases.
- pitch/PITCH_DECK_OUTLINE.md: estructura de slides.
- pitch/DEMO_SCRIPT_2_MIN.md: guion hablado para demo/pitch.
- mvp/score-engine.ts: ejemplo de motor de score implementable.
- mvp/sample-score.json: ejemplo de output de la API.
- contracts/CreditScoreBadge.sol: contrato SBT conceptual para Avalanche Fuji.
- architecture/DIAGRAMA.md: diagrama lógico Mermaid.
- research/CAPTURAS_Y_REFERENCIAS.md: resumen de capturas y referencias.

## Web funcional local

La landing explicativa está en:

```text
web/index.html
```

La dApp simulada funcional está en un HTML separado:

```text
web/dapp.html
```

Para abrirla:

```bat
cd C:\Users\nacho\Desktop\CREDITSCORE
python -m http.server 3000
```

Luego entrar a:

```text
http://localhost:3000/web/
```

Para ir directo a la dApp:

```text
http://localhost:3000/web/dapp.html
```

La web incluye:

- Conectar wallet vía `window.ethereum` si MetaMask/Core está disponible.
- Formulario editable de wallet, X handle, antigüedad, actividad DeFi, social score y riesgo.
- Motor de scoring en JavaScript en el navegador.
- Perfil crediticio dinámico tipo Fair.Club.
- Tabs funcionales: Overview, Risk, Social, History.
- Simulador de crédito dinámico: LTV, APR, límite y colateral.
- JSON API preview regenerado en tiempo real.
- Exportación del score como JSON.
- Badge demo/attestation payload para Avalanche Fuji.
- Persistencia local con `localStorage`.

## MVP recomendado

Flujo demo:

1. Usuario conecta wallet Avalanche.
2. Usuario ingresa handle de X.
3. Backend consulta Fair.Club y métricas Avalanche.
4. Score engine calcula score, banda, confidence y razones.
5. UI muestra dashboard y recomendaciones.
6. Opcional: usuario mintea un Credit Badge/SBT en Avalanche Fuji.
7. Simulador de lending ajusta LTV/APR/límite según el score.

## Stack sugerido

- Frontend: Next.js, TypeScript, Tailwind, Wagmi/Viem, Core Wallet/RainbowKit.
- Backend: Next.js API Routes o FastAPI.
- Blockchain: Avalanche Fuji, Solidity, Hardhat, OpenZeppelin.
- Data: Fair.Club API, Avalanche RPC/Glacier/Snowtrace, futuros Arkham/DeBank/Cielo.

## Recomendación estratégica

Presentarlo como infraestructura B2B/API para protocolos, no solo como app de usuario final. La app de usuario es la demo; el producto real es un risk oracle/reputation API para lending protocols, DAOs, launchpads y fintechs Web3.
