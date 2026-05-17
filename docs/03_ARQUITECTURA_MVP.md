# 03 — Arquitectura MVP

## Objetivo técnico

Construir una demo funcional donde un usuario conecta wallet Avalanche, ingresa handle X, obtiene un score explicable y puede generar una attestation/badge en Avalanche Fuji.

## Componentes

1. Frontend dApp.
2. Backend API.
3. Scoring Engine.
4. Data Providers.
5. Smart Contract CreditScoreBadge.
6. Storage/cache.

## Stack recomendado

Frontend:
- Next.js.
- TypeScript.
- TailwindCSS.
- Wagmi + Viem.
- Core Wallet o RainbowKit.
- Recharts para visualización.

Backend:
- Next.js API Routes para velocidad.
- Alternativa: FastAPI.

Blockchain:
- Avalanche Fuji.
- Solidity.
- Hardhat.
- OpenZeppelin.

Storage:
- Supabase o SQLite.
- Para hackathon, puede bastar cache en JSON + mocks.

## Flujo

Usuario -> Frontend -> API /api/score -> Fair.Club + Avalanche Provider -> Score Engine -> Resultado -> Badge/Attestation Fuji.

## Endpoints MVP

### POST /api/score

Request:

```json
{
  "wallet": "0xabc...",
  "xHandle": "usuario",
  "chainId": 43113
}
```

Response:

```json
{
  "wallet": "0xabc...",
  "xHandle": "usuario",
  "score": 742,
  "riskBand": "Good",
  "confidence": 0.81,
  "components": {
    "wallet": 781,
    "social": 690,
    "ecosystem": 842
  },
  "reasons": [
    {
      "code": "WALLET_AGE_POSITIVE",
      "impact": 72,
      "direction": "positive",
      "description": "La wallet tiene historial suficiente."
    }
  ],
  "scoreHash": "0x...",
  "signature": "0x...",
  "issuedAt": "2026-05-17T13:07:47+02:00",
  "expiresAt": "2026-06-16T13:07:47+02:00"
}
```

### POST /api/attestation/prepare

Prepara payload para mintear badge/SBT.

### GET /api/metadata/:scoreHash

Devuelve metadata del badge.

## Smart contract opcional

CreditScoreBadge debe ser no transferible.

Datos on-chain recomendados:

- user.
- riskBand.
- scoreHash.
- issuedAt.
- modelVersion.

Evitar guardar handle X o señales sensibles en texto claro.

## Contrato conceptual

```solidity
contract CreditScoreBadge is ERC721URIStorage, Ownable {
    address public signer;
    uint256 public nextTokenId;
    mapping(address => uint256) public latestBadgeOf;
    mapping(bytes32 => bool) public usedScoreHashes;

    event BadgeMinted(address indexed user, uint256 indexed tokenId, uint8 riskBand, bytes32 scoreHash, uint256 issuedAt);

    function mintBadge(address user, uint8 riskBand, bytes32 scoreHash, string calldata metadataURI, bytes calldata signature) external {
        require(msg.sender == user, "Only user");
        require(!usedScoreHashes[scoreHash], "Score already used");
        // verify signature
        uint256 tokenId = ++nextTokenId;
        usedScoreHashes[scoreHash] = true;
        latestBadgeOf[user] = tokenId;
        _safeMint(user, tokenId);
        _setTokenURI(tokenId, metadataURI);
        emit BadgeMinted(user, tokenId, riskBand, scoreHash, block.timestamp);
    }

    function transferFrom(address, address, uint256) public pure override { revert("Soulbound"); }
}
```

## Provider abstraction

- FairClubProvider: social-impact, token-holder, profile.
- AvalancheProvider: balance, tx_count, activity, tokens, contracts.
- FutureProviders: Arkham, DeBank, Cielo.

## Fallback demo

Si una API falla:

- Usar fixtures realistas.
- Mostrar providerStatus.
- Bajar confidence.
- Nunca bloquear la demo.
