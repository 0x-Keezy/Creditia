# 01 — Propuesta Hackathon

## Nombre

CREDITSCORE

## Tagline

Portable credit reputation for Avalanche.

## Categorías objetivo

1. Crédito Descentralizado.
2. Analítica y Scoring Crediticio On-Chain.

## One-liner

CREDITSCORE combina reputación on-chain de wallet y reputación social de X/Fair.Club para generar un credit score verificable que protocolos de Avalanche pueden usar para ajustar crédito, LTV, APR y colateral.

## Problema

DeFi aún no tiene un sistema confiable de reputación crediticia portable. El usuario puede cambiar de wallet fácilmente, fragmentar actividad o crear identidades nuevas. Como consecuencia, los protocolos exigen sobrecolateralización y no pueden premiar a usuarios confiables.

## Solución

Un motor de scoring híbrido:

- Wallet Reputation Score: comportamiento financiero on-chain.
- Social Reputation Score: reputación social y anti-bot.
- Credit Confidence Score: output final para lending.
- Badge/attestation en Avalanche para portabilidad.
- API para protocolos.

## Demo propuesta

1. Conectar wallet Avalanche.
2. Ingresar handle de X.
3. Consultar Fair.Club/API social + métricas on-chain.
4. Calcular score 0-1000.
5. Mostrar banda, razones y recomendaciones.
6. Mintear Credit Badge en Fuji.
7. Simular préstamo: condiciones cambian según score.

## Criterios de evaluación y respuesta

### Viabilidad de negocio

Mercado B2B: lending protocols, DAOs, launchpads, fintechs Web3 y RWA. La monetización es clara: API, SaaS y revenue share.

### Viabilidad técnica

MVP implementable con Next.js, Fair.Club API, Avalanche RPC y contrato SBT simple.

### Avance del MVP

Demo end-to-end prioritaria: score + dashboard + badge + simulador.

### Uso de Avalanche y partners

Avalanche Fuji para badge/attestation, C-Chain/EVM, lectura de actividad wallet, potencial integración con ecosistema DeFi.

### Modelo de negocio

API por consulta, planes mensuales y revenue share con préstamos originados usando CREDITSCORE.

## Ventaja competitiva

CREDITSCORE no es solo wallet analytics ni solo social scoring. Es una capa de underwriting: convierte señales dispersas en decisiones de crédito accionables.

## Pitch de 60 segundos

En DeFi, casi todo préstamo requiere colateral excesivo porque los protocolos no saben quién está detrás de una wallet ni si esa wallet representa historial confiable. Una persona puede crear otra wallet y empezar desde cero.

CREDITSCORE resuelve esto creando una reputación crediticia portable para Avalanche. Analizamos comportamiento on-chain —edad, actividad, DeFi, liquidaciones, estabilidad, riesgo— y lo combinamos con reputación social de X/Fair.Club —smart followers, impacto social y probabilidad de bot.

El resultado es un score explicable que protocolos pueden usar para ofrecer mejores tasas, ajustar colateral, detectar sybils y habilitar crédito más eficiente. CREDITSCORE convierte reputación en acceso financiero.
