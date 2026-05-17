# 05 — Plan de implementación MVP

> Para implementar con subagent-driven-development: dividir cada bloque en tareas pequeñas y revisar spec + calidad.

## Fase 1 — Setup

1. Crear repo GitHub.
2. Crear app Next.js + TypeScript.
3. Configurar Tailwind.
4. Configurar Wagmi/Viem.
5. Crear variables .env:
   - FAIR_CLIENT_ID
   - FAIR_CLIENT_SECRET
   - AVALANCHE_RPC_URL
   - BACKEND_SIGNER_PRIVATE_KEY

## Fase 2 — UI base

1. Landing.
2. Wallet connect.
3. Input handle X.
4. Loading states.
5. Score dashboard.
6. Reasons list.
7. Lending simulator card.

## Fase 3 — Backend

1. Crear /api/score.
2. Crear FairClubProvider.
3. Crear AvalancheProvider.
4. Crear scoring.ts.
5. Crear signing.ts para scoreHash.
6. Crear fallback fixtures.

## Fase 4 — Scoring

1. Implementar normalización 0-1000.
2. Implementar Wallet Score MVP.
3. Implementar Social Score MVP.
4. Implementar Ecosystem Score.
5. Implementar red flags.
6. Implementar reason codes.
7. Tests unitarios.

## Fase 5 — Avalanche

1. Crear contrato CreditScoreBadge.
2. Tests del contrato.
3. Deploy a Fuji.
4. Crear /api/attestation/prepare.
5. Crear botón Mint Badge.
6. Mostrar link a explorer.

## Fase 6 — Pitch y entrega

1. README final.
2. Pitch deck.
3. Demo script.
4. Video/gif.
5. Repo limpio.
6. Envío por Avalanche Builder Hub.

## Prioridad si falta tiempo

1. Score UI + mock data.
2. Fair.Club API o fixture.
3. Avalanche wallet basic metrics.
4. Reason codes.
5. Demo lending simulator.
6. Badge on-chain si alcanza.

## Demo script de 2 minutos

1. “DeFi no tiene identidad crediticia portable.”
2. Conectar wallet.
3. Ingresar X handle.
4. Mostrar cálculo.
5. Explicar score y reasons.
6. Mostrar condiciones de préstamo.
7. Mint badge en Fuji.
8. Cierre: “CREDITSCORE is the trust layer for decentralized credit on Avalanche.”
