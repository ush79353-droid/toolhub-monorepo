/**
 * Omega estimated sock-loss math — pure functions.
 * p = clamp(p0 * Fp * Fw * Fa * Fl, 0, 1); SLI = 100p
 */

import {
  ATTITUDE_FACTORS,
  BASELINE_SOCK_LOSS_PROBABILITY,
  MODEL_DISCLAIMER,
  MODEL_VERSION,
  PRECAUTION_FACTORS,
  RISK_THRESHOLDS,
  laundryLoadFactor,
  washComplexityFactor,
} from './model-config';
import type {
  LaundryAttitude,
  LaundryFrequencyUnit,
  LostSocksResult,
  PrecautionLevel,
  ReplacementStrategy,
  SockLossRiskCategory,
} from './types';
import {
  ATTITUDE_LABELS,
  PRECAUTION_LABELS,
  RISK_LABELS,
  STRATEGY_LABELS,
} from './types';

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function calculateAnnualWashes(
  numberOfWashes: number,
  unit: LaundryFrequencyUnit,
): number {
  return unit === 'week' ? numberOfWashes * 52 : numberOfWashes * 12;
}

export function normalizeLaundryFrequency(
  numberOfWashes: number,
  unit: LaundryFrequencyUnit,
): { weekly: number; annual: number } {
  if (unit === 'week') {
    return { weekly: numberOfWashes, annual: numberOfWashes * 52 };
  }
  const weekly = (numberOfWashes * 12) / 52;
  return { weekly, annual: numberOfWashes * 12 };
}

export function calculateWeeklySocksWashed(
  people: number,
  socksPerPersonPerDay: number,
): number {
  return people * socksPerPersonPerDay * 7;
}

export function getPrecautionFactor(level: PrecautionLevel): number {
  return PRECAUTION_FACTORS[level];
}

export function getWashComplexityFactor(washTypes: number): number {
  return washComplexityFactor(washTypes);
}

export function getLaundryAttitudeFactor(attitude: LaundryAttitude): number {
  return ATTITUDE_FACTORS[attitude];
}

export function getLaundryLoadFactor(socksPerWeek: number): number {
  return laundryLoadFactor(socksPerWeek);
}

export function calculateSockLossProbability(params: {
  precautionLevel: PrecautionLevel;
  washTypes: number;
  laundryAttitude: LaundryAttitude;
  socksWashedPerWeek: number;
}): number {
  const Fp = getPrecautionFactor(params.precautionLevel);
  const Fw = getWashComplexityFactor(params.washTypes);
  const Fa = getLaundryAttitudeFactor(params.laundryAttitude);
  const Fl = getLaundryLoadFactor(params.socksWashedPerWeek);
  return clamp(
    BASELINE_SOCK_LOSS_PROBABILITY * Fp * Fw * Fa * Fl,
    0,
    1,
  );
}

export function calculateSockLossIndex(probability: number): number {
  return 100 * clamp(probability, 0, 1);
}

export function calculateExpectedWeeklySockLoss(
  socksWashedPerWeek: number,
  p: number,
): number {
  return Math.max(0, socksWashedPerWeek) * clamp(p, 0, 1);
}

export function calculateExpectedMonthlySockLoss(
  expectedWeeklyLoss: number,
): number {
  return expectedWeeklyLoss * (52 / 12);
}

export function calculateExpectedAnnualSockLoss(
  expectedWeeklyLoss: number,
): number {
  return expectedWeeklyLoss * 52;
}

export function calculateAtLeastOneSockLossProbability(
  p: number,
  n: number,
): number {
  const prob = clamp(p, 0, 1);
  if (n <= 0) return 0;
  if (prob >= 1) return 1;
  // 1 - (1-p)^n — guard large n via exp
  if (n > 5000) {
    return clamp(1 - Math.exp(n * Math.log(1 - prob)), 0, 1);
  }
  return clamp(1 - (1 - prob) ** n, 0, 1);
}

export function calculateCostPerSock(
  pairPrice: number,
  socksPerPair: number,
): number {
  const pair = Math.max(socksPerPair, 1e-9);
  return pairPrice / pair;
}

export function calculateWeeklyReplacementCost(
  expectedWeeklyLoss: number,
  costPerSock: number,
  strategy: ReplacementStrategy,
): number {
  if (strategy === 'complete-pairs') {
    // Missing socks often force buying a full pair (2 socks worth) per lost sock
    return expectedWeeklyLoss * costPerSock * 2;
  }
  return expectedWeeklyLoss * costPerSock;
}

export function calculateMonthlyReplacementCost(
  weeklyCost: number,
): number {
  return weeklyCost * (52 / 12);
}

export function calculateAnnualReplacementCost(
  weeklyCost: number,
): number {
  return weeklyCost * 52;
}

export function getSockLossRiskCategory(
  chancePercent: number,
): SockLossRiskCategory {
  if (chancePercent <= RISK_THRESHOLDS.lowMax) return 'low';
  if (chancePercent <= RISK_THRESHOLDS.moderateMax) return 'moderate';
  if (chancePercent <= RISK_THRESHOLDS.highMax) return 'high';
  return 'very-high';
}

export function getSockLossRecommendations(params: {
  precautionLevel: PrecautionLevel;
  washTypes: number;
  people: number;
  washFrequencyWeekly: number;
  riskCategory: SockLossRiskCategory;
}): string[] {
  const tips: string[] = [];
  if (params.precautionLevel === 'none' || params.precautionLevel === 'basic') {
    tips.push('Use mesh laundry bags for socks.');
    tips.push('Count socks before and after washing.');
    tips.push('Pair socks during sorting and check washer drum seals after loads.');
  }
  if (params.washTypes >= 3) {
    tips.push('Keep sock loads consistent and use labeled baskets between wash types.');
  }
  if (params.people >= 3) {
    tips.push('Assign individual laundry bags and a simple sock organizer per person.');
  }
  if (params.washFrequencyWeekly >= 5) {
    tips.push(
      'With frequent washes, check the washer drum and larger garments for trapped socks (do not open moving or hazardous parts).',
    );
  }
  if (params.riskCategory === 'high' || params.riskCategory === 'very-high') {
    tips.push('Improve pairing habits and reduce loose sock handling between baskets.');
  }
  if (tips.length === 0) {
    tips.push('Keep pairing socks and checking machines after each load.');
  }
  return tips;
}

export function calculateLostSocksResults(params: {
  people: number;
  precautionLevel: PrecautionLevel;
  washTypes: number;
  numberOfWashes: number;
  washFrequencyUnit: LaundryFrequencyUnit;
  laundryAttitude: LaundryAttitude;
  socksWashedPerWeek: number;
  averagePairPrice: number | null;
  socksPerPair: number;
  replacementStrategy: ReplacementStrategy;
}): LostSocksResult {
  const freq = normalizeLaundryFrequency(
    params.numberOfWashes,
    params.washFrequencyUnit,
  );
  const p = calculateSockLossProbability({
    precautionLevel: params.precautionLevel,
    washTypes: params.washTypes,
    laundryAttitude: params.laundryAttitude,
    socksWashedPerWeek: params.socksWashedPerWeek,
  });
  const index = calculateSockLossIndex(p);
  const chancePercent = 100 * p;
  const weeklyLoss = calculateExpectedWeeklySockLoss(
    params.socksWashedPerWeek,
    p,
  );
  const monthlyLoss = calculateExpectedMonthlySockLoss(weeklyLoss);
  const annualLoss = calculateExpectedAnnualSockLoss(weeklyLoss);
  const annualSocksProcessed = params.socksWashedPerWeek * 52;
  const annualAny =
    annualSocksProcessed > 0
      ? calculateAtLeastOneSockLossProbability(p, annualSocksProcessed)
      : null;

  const risk = getSockLossRiskCategory(chancePercent);
  const recommendations = getSockLossRecommendations({
    precautionLevel: params.precautionLevel,
    washTypes: params.washTypes,
    people: params.people,
    washFrequencyWeekly: freq.weekly,
    riskCategory: risk,
  });

  let costPerSock: number | null = null;
  let weeklyCost: number | null = null;
  let monthlyCost: number | null = null;
  let annualCost: number | null = null;
  if (params.averagePairPrice != null && params.averagePairPrice >= 0) {
    costPerSock = calculateCostPerSock(
      params.averagePairPrice,
      params.socksPerPair,
    );
    weeklyCost = calculateWeeklyReplacementCost(
      weeklyLoss,
      costPerSock,
      params.replacementStrategy,
    );
    monthlyCost = calculateMonthlyReplacementCost(weeklyCost);
    annualCost = calculateAnnualReplacementCost(weeklyCost);
  }

  const assumptions = [
    MODEL_DISCLAIMER,
    `Model ${MODEL_VERSION}: baseline p₀=${BASELINE_SOCK_LOSS_PROBABILITY}`,
    `Precautions: ${PRECAUTION_LABELS[params.precautionLevel]} (×${fmt(getPrecautionFactor(params.precautionLevel), 2)})`,
    `Attitude: ${ATTITUDE_LABELS[params.laundryAttitude]} — subjective heuristic only`,
    'Weekly→monthly uses ×(52/12); weekly→annual uses ×52',
    'At-least-one probability assumes independent identical loss events',
  ];

  const warnings: string[] = [];
  if (params.socksWashedPerWeek === 0) {
    warnings.push('Zero socks washed → expected losses are zero.');
  }
  if (p > 0.1) {
    warnings.push('Modeled loss chance is high — treat as a prompt to improve habits, not a forecast.');
  }

  return {
    sockLossIndex: index,
    sockLossProbability: p,
    chanceOfLosingSockPercent: chancePercent,
    expectedWeeklyLoss: weeklyLoss,
    expectedMonthlyLoss: monthlyLoss,
    expectedAnnualLoss: annualLoss,
    annualProbabilityOfAnyLoss: annualAny,
    annualWashes: freq.annual,
    socksWashedPerWeek: params.socksWashedPerWeek,
    weeklyReplacementCost: weeklyCost,
    monthlyReplacementCost: monthlyCost,
    annualReplacementCost: annualCost,
    costPerSock,
    riskCategory: risk,
    recommendations,
    assumptions,
    formulaSteps: [
      `p = clamp(p₀·Fp·Fw·Fa·Fl) = ${fmt(p, 4)} → chance ${fmt(chancePercent, 2)}%`,
      `SLI = 100p = ${fmt(index, 2)}`,
      `Weekly loss = ${fmt(params.socksWashedPerWeek, 1)} × p = ${fmt(weeklyLoss, 2)} socks`,
      `Annual loss ≈ ${fmt(annualLoss, 1)} socks · risk ${RISK_LABELS[risk]}`,
      params.averagePairPrice != null
        ? `Replacement (${STRATEGY_LABELS[params.replacementStrategy]}): ~${fmt(annualCost ?? 0, 2)} / year`
        : 'Money section not calculated',
    ],
    explanation: `Omega estimated Sock Loss Index ${fmt(index, 1)} with ~${fmt(chancePercent, 2)}% chance a sock is lost per wash. Expected ~${fmt(annualLoss, 1)} socks/year at your laundry volume.`,
    warnings,
  };
}
