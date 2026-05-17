# CREDITSCORE — Documento para socio

Fecha de preparación: 2026-05-17

## 1. Resumen ejecutivo

CREDITSCORE es una infraestructura de scoring crediticio para Avalanche que permite evaluar la confiabilidad financiera de una persona o entidad sin depender de bancos ni historial crediticio tradicional.

La idea parte de un problema central de DeFi: una wallet por sí sola no es una identidad crediticia confiable. Un usuario puede crear una wallet nueva, abandonar una wallet con mal historial o repartir actividad entre múltiples wallets. Por eso la mayoría del crédito DeFi exige colateral excesivo.

CREDITSCORE propone un sistema de doble reputación:

1. Reputación on-chain de la wallet: comportamiento financiero verificable.
2. Reputación social: señales de X/Fair.Club para validar actividad humana, reputación y resistencia a bots/sybil.

El resultado es un Credit Confidence Score que protocolos de lending pueden usar para ajustar condiciones: LTV, APR, límite de préstamo, colateral requerido y necesidad de revisión manual.

Frase de pitch:

“La wallet muestra qué hiciste con tu dinero. La reputación social muestra si eres un participante real y confiable. CREDITSCORE une ambas señales para hacer el crédito DeFi más seguro.”

## 2. Problema

En crédito tradicional, bancos y bureaus usan historial financiero, identidad y comportamiento para estimar riesgo. En DeFi, los protocolos normalmente solo ven una wallet. Eso genera varios problemas:

- Una wallet puede ser nueva aunque la persona sea confiable.
- Una wallet puede tener actividad falsa o manipulada.
- Un usuario puede abandonar una wallet con mal historial.
- Los protocolos no diferencian bien entre buenos y malos borrowers.
- El crédito termina siendo sobrecolateralizado y poco accesible.
- Usuarios sin historial bancario quedan fuera, aunque tengan reputación on-chain real.

Insight clave:

El próximo salto del crédito DeFi no será solo más liquidez; será mejor underwriting.

## 3. Solución

CREDITSCORE es una capa de reputación crediticia portable para Avalanche.

El usuario conecta wallet y agrega su handle de X. El sistema analiza señales on-chain, señales sociales y fuentes externas como Fair.Club. Luego produce:

- Score 0-1000.
- Banda de riesgo.
- Confidence level.
- Explicación del score.
- Recomendaciones para mejorar.
- API/attestation para protocolos.
- Badge no transferible opcional en Avalanche Fuji.

La app no necesita revelar datos sensibles on-chain. En cadena se puede guardar solo un hash, una banda de riesgo, timestamp y emisor.

## 4. Por qué Avalanche

Avalanche encaja especialmente bien porque:

- Tiene foco DeFi y baja latencia.
- C-Chain permite desplegar contratos EVM rápidamente.
- Fuji Testnet permite demo funcional.
- Las bajas fees hacen viable actualizar badges/attestations.
- El ecosistema puede beneficiarse de una capa de underwriting para lending, RWA, DAOs y subnets/L1s.

En la demo, CREDITSCORE debería mostrar uso visible de Avalanche:

1. Lectura de actividad de wallet Avalanche.
2. Contrato CreditScoreBadge en Fuji.
3. Simulador de lending que ajusta condiciones según score.
4. Enlace a explorador de transacción/badge.

## 5. Doble sistema de reputación

### 5.1 Wallet Reputation Score

Evalúa comportamiento financiero on-chain:

- Edad de wallet.
- Número y frecuencia de transacciones.
- Volumen ajustado, evitando wash trading.
- Actividad en protocolos DeFi.
- Historial de préstamos y repagos.
- Liquidaciones.
- Estabilidad de holdings.
- P&L y drawdown.
- Diversidad de activos y protocolos.
- Interacciones con smart money.
- Exposición a rugs/scams.
- Señales de airdrop farming o wallet hopping.
- Actividad específica en Avalanche.

Fuentes actuales/futuras:

- Avalanche RPC / Glacier / Snowtrace.
- Arkham para inteligencia de entidades.
- DeBank para portfolios y actividad DeFi.
- Cielo para wallet tracking y patrones.

### 5.2 Social Reputation Score

Evalúa si la identidad social parece real, reputada y consistente:

- Edad de cuenta X.
- Smart followers.
- Calidad de engagement.
- Bot likelihood.
- Reputación comunitaria.
- Verificación o vínculo wallet-social.
- Fair.Club Social Impact Score.
- Fair.Club Token Holder Score.

Fair.Club es una base interesante porque ya combina reputación social y wallet history para evaluar perfiles en contexto de acceso a deals/presales. CREDITSCORE adapta ese enfoque al problema de crédito y lending.

## 6. Fair.Club como base/inspiración

De las capturas y docs revisados:

- Fair.Club usa Social Impact Score para analizar X/Twitter con IA, verificar si el usuario no es bot, analizar smart followers y evitar perfiles que promueven proyectos “bad/shill”.
- Token Holder Score analiza wallets para P&L, volumen de inversión y tiempo de hold.
- FAIR Score combina Social Impact Score + Token Holder Score con máximo 3000 puntos.
- API pública usa headers X-Fair-Client-Id y X-Fair-Client-Secret.
- Endpoints visibles: /social-impact, /token-holder, /profile o public-profile.

CREDITSCORE puede usar Fair.Club como una fuente de reputación, pero debe agregar:

- Fórmula crediticia propia.
- Mapping a APR/LTV/colateral.
- Riesgo de liquidación/repago.
- Attestation en Avalanche.
- API para protocolos de lending.

## 7. Producto MVP

La versión de hackathon debe ser simple y convincente.

Flujo:

1. Landing: “Get your Avalanche Credit Score”.
2. Connect Wallet.
3. Input de handle X.
4. Generar score.
5. Dashboard con:
   - Score total.
   - Wallet score.
   - Social score.
   - Sybil/bot risk.
   - Risk band.
   - Top positivos y negativos.
   - Cómo mejorar.
6. Botón: Mint Credit Badge.
7. Simulador: “Con este score, un lending protocol podría ofrecerte X LTV, Y APR y Z límite”.

Must-have:

- Score explicable.
- Datos reales o mockeados con providerStatus claro.
- Integración Fair.Club si hay credenciales.
- Lectura básica Avalanche.
- Badge o attestation on-chain.
- README y pitch.

Nice-to-have:

- Contrato SBT.
- API endpoint pública.
- Demo video.
- HyperFrames video/pitch para presentación.

## 8. Modelo de negocio

El cliente principal no debería ser el usuario final, sino protocolos y empresas.

Clientes:

- Protocolos de lending.
- DAOs que otorgan grants o contributor loans.
- Launchpads que quieren detectar sybil.
- Fintechs Web3.
- RWA/lending marketplaces.
- Risk analytics platforms.

Monetización:

1. API SaaS por volumen.
2. Planes mensuales para protocolos.
3. Revenue share por préstamo originado usando el score.
4. Reportes premium de riesgo.
5. Mint fee por Credit Passport/Badge.
6. Scoring custom enterprise.

Modelo recomendado:

API + revenue share. El score genera valor directo cuando ayuda a originar préstamos más seguros.

## 9. Riesgos y mitigación

### Wallet hopping

Mitigación:
- Penalizar wallets nuevas sin historial.
- Usar vínculo social opt-in.
- Detectar clusters de wallets.
- Credit Passport portable.

### Manipulación social

Mitigación:
- Bot likelihood.
- Smart followers, no solo follower count.
- Engagement quality.
- Growth anomalies.

### Privacidad

Mitigación:
- Opt-in.
- No guardar datos sensibles en cadena.
- Hash de handle y score.
- A futuro ZK proofs.

### Regulación

Mitigación:
- Posicionar como analytics/risk signal, no como bureau regulado.
- No usar atributos protegidos.
- Explicabilidad y control por el protocolo integrador.

### Score arbitrario

Mitigación:
- Pesos públicos.
- Reason codes.
- modelVersion.
- Separar score de confidence.

## 10. Diferenciación

CREDITSCORE no compite directamente con Arkham, DeBank, Cielo o Fair.Club. Los usa como fuentes.

Diferencia principal:

- Arkham/DeBank/Cielo = datos e inteligencia wallet.
- Fair.Club/Frontrun/ClipX = reputación social/perfil.
- CREDITSCORE = motor de underwriting crediticio + API + attestation Avalanche.

Esto transforma señales dispersas en una decisión financiera accionable.

## 11. Cómo ganar la hackathon

Alinear el proyecto con criterios de evaluación:

### Viabilidad de negocio

Mercado claro: lending protocols, DAOs, launchpads, fintechs Web3. Monetización API + revenue share.

### Viabilidad técnica

Arquitectura simple: frontend, API, scoring engine, provider adapters, contrato badge.

### Avance del MVP

Demo end-to-end: conectar wallet, generar score, ver explicación, mintear badge, simular préstamo.

### Uso de Avalanche

Fuji contract, wallet Avalanche, risk badge, lending simulator, low-cost attestations.

### Modelo de negocio

API B2B, subscription, per-call pricing y revenue share.

## 12. Próximos pasos recomendados

1. Confirmar si tendremos credenciales de Fair.Club.
2. Crear repo GitHub.
3. Implementar MVP Next.js.
4. Crear contrato CreditScoreBadge en Fuji.
5. Preparar dataset mock para demo si una API falla.
6. Crear pitch deck de 10-12 slides.
7. Grabar demo con narrativa de 2 minutos.
8. Preparar video HyperFrames para impacto visual.

## 13. Conclusión

CREDITSCORE puede ser una propuesta fuerte porque ataca un problema real: sin reputación portable, DeFi no puede escalar crédito eficiente. La combinación wallet + social hace el score más robusto frente a sybil y cold-start. Avalanche aporta una base técnica rápida y barata para attestations, badges y protocolos de lending.

La mejor versión para hackathon no es construir un banco completo, sino demostrar una capa de underwriting que cualquier protocolo puede integrar.
