export type RiskBand = 'Prime' | 'Strong' | 'Good' | 'Watchlist' | 'High Risk' | 'Reject';

export type ScoreInput = {
  walletAgeDays: number;
  activeMonths: number;
  walletAgeMonths: number;
  totalVolumeUsd: number;
  suspectedWashVolumeUsd: number;
  txCount: number;
  protocolCategories: number;
  assetsHeld: number;
  loansRepaidCount: number;
  loansRepaidUsd: number;
  liquidationCount: number;
  liquidationRecent: boolean;
  holdingsStability: number; // 0..1
  pnlScore: number; // 0..1000
  rugExposure: number; // 0..1
  smartMoneyScore: number; // 0..1000
  sybilRisk: number; // 0..1
  socialAccountAgeDays: number;
  verificationScore: number; // 0..1000
  botProbability: number; // 0..1
  smartFollowersScore: number; // 0..1000
  engagementScore: number; // 0..1000
  communityReputationScore: number; // 0..1000
  walletSocialConsistencyScore: number; // 0..1000
  fairclubSocialImpactScore: number; // 0..1000 normalized
  fairclubTokenHolderScore: number; // 0..1000 normalized
  avalancheActivityScore: number; // 0..1000
};

const clamp = (n: number, min = 0, max = 1000) => Math.max(min, Math.min(max, n));
const safeDiv = (a: number, b: number) => b === 0 ? 0 : a / b;

export function riskBand(score: number): RiskBand {
  if (score >= 850) return 'Prime';
  if (score >= 750) return 'Strong';
  if (score >= 650) return 'Good';
  if (score >= 550) return 'Watchlist';
  if (score >= 400) return 'High Risk';
  return 'Reject';
}

export function calculateWalletScore(i: ScoreInput) {
  const walletAgeScore = clamp((i.walletAgeDays / 730) * 1000);
  const continuityScore = clamp(safeDiv(i.activeMonths, Math.max(i.walletAgeMonths, 1)) * 1000);
  const netVolume = Math.max(0, i.totalVolumeUsd - i.suspectedWashVolumeUsd);
  const volumeScore = clamp((Math.log10(1 + netVolume) / Math.log10(1 + 250_000)) * 1000);
  const txPerMonth = safeDiv(i.txCount, Math.max(i.walletAgeDays / 30, 1));
  const frequencyScore = clamp((txPerMonth / 25) * 1000);
  const protocolDiversityScore = clamp((i.protocolCategories / 6) * 1000);
  const assetDiversityScore = clamp((i.assetsHeld / 10) * 1000);
  const repaymentScore = clamp((0.6 * Math.min(i.loansRepaidCount / 5, 1) + 0.4 * (Math.log10(1 + i.loansRepaidUsd) / Math.log10(1 + 50_000))) * 1000);
  const liquidationScore = clamp(1000 - i.liquidationCount * 200 - (i.liquidationRecent ? 300 : 0));
  const stabilityScore = clamp(i.holdingsStability * 1000);
  const rugScore = clamp(1000 - i.rugExposure * 1000);
  const airdropFarmingScore = clamp((1 - i.sybilRisk) * 1000);

  return clamp(
    0.10 * walletAgeScore +
    0.07 * continuityScore +
    0.10 * volumeScore +
    0.05 * frequencyScore +
    0.08 * protocolDiversityScore +
    0.04 * assetDiversityScore +
    0.15 * repaymentScore +
    0.12 * liquidationScore +
    0.08 * stabilityScore +
    0.05 * i.pnlScore +
    0.05 * rugScore +
    0.06 * i.smartMoneyScore +
    0.05 * airdropFarmingScore
  );
}

export function calculateSocialScore(i: ScoreInput) {
  const socialAgeScore = clamp((i.socialAccountAgeDays / 1095) * 1000);
  const botScore = clamp((1 - i.botProbability) * 1000);

  return clamp(
    0.15 * socialAgeScore +
    0.10 * i.verificationScore +
    0.20 * botScore +
    0.15 * i.smartFollowersScore +
    0.15 * i.engagementScore +
    0.15 * i.communityReputationScore +
    0.10 * i.walletSocialConsistencyScore
  );
}

export function calculateEcosystemScore(i: ScoreInput) {
  return clamp(
    0.25 * i.fairclubSocialImpactScore +
    0.25 * i.fairclubTokenHolderScore +
    0.15 * i.communityReputationScore +
    0.15 * i.verificationScore +
    0.20 * i.avalancheActivityScore
  );
}

export function calculateCreditScore(i: ScoreInput) {
  const walletScore = calculateWalletScore(i);
  const socialScore = calculateSocialScore(i);
  const ecosystemScore = calculateEcosystemScore(i);

  let penalties = 0;
  if (i.sybilRisk > 0.85) penalties += 500;
  else if (i.sybilRisk > 0.70) penalties += 250;
  else if (i.sybilRisk > 0.50) penalties += 150;

  if (i.botProbability > 0.90) penalties += 400;
  else if (i.botProbability > 0.70) penalties += 150;

  if (i.liquidationRecent) penalties += 150;
  if (i.rugExposure > 0.50) penalties += 150;

  const positiveBonus = Math.min(150, i.loansRepaidCount >= 3 ? 50 : 0);

  const rawScore = 0.70 * walletScore + 0.20 * socialScore + 0.10 * ecosystemScore;
  const score = Math.round(clamp(rawScore - penalties + positiveBonus));

  return {
    score,
    riskBand: riskBand(score),
    components: {
      walletScore: Math.round(walletScore),
      socialScore: Math.round(socialScore),
      ecosystemScore: Math.round(ecosystemScore),
      penalties,
      positiveBonus,
    },
  };
}
