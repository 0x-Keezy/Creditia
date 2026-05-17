# Diagrama lógico — CREDITSCORE

```mermaid
flowchart TD
    U[Usuario] --> FE[Frontend dApp]
    FE --> W[Wallet Avalanche]
    FE --> X[Handle X]
    FE --> API[Backend API /api/score]
    API --> FC[Fair.Club Provider]
    API --> AV[Provider Avalanche RPC/Glacier]
    API --> SE[Scoring Engine]
    FC --> SE
    AV --> SE
    SE --> OUT[Score + Risk Band + Reasons]
    OUT --> FE
    OUT --> SIG[Signed scoreHash]
    FE --> SIM[Simulador Lending]
    FE --> MINT[Mint Credit Badge]
    MINT --> SC[CreditScoreBadge en Avalanche Fuji]
```

## Decisión de crédito

```mermaid
flowchart LR
    SCORE[Credit Score] --> LTV[LTV]
    SCORE --> APR[APR]
    SCORE --> LIMIT[Credit Limit]
    SCORE --> COLLATERAL[Collateral Requirement]
    RED[Red Flags] --> LTV
    RED --> APR
    RED --> COLLATERAL
    CONF[Confidence] --> REVIEW[Manual Review]
```
