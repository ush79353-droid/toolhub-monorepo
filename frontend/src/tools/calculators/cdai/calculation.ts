/**
 * Crohn's Disease Activity Index (CDAI) — Best et al. 1976 component weights,
 * using the screenshot/Omni single-rating convention for pain and well-being:
 *
 * 1. Liquid stools (7-day total) × 2
 * 2. Average daily abdominal pain (0–3) × 5
 * 3. Average daily well-being (0–4) × 7
 * 4. Complication count × 20
 * 5. Antidiarrheal use (0/1) × 30
 * 6. Abdominal mass code (0 / 2 / 5) × 10
 * 7. Hematocrit deficit: (47−Hct) male or (42−Hct) female × 6
 * 8. Weight: 100 × (ideal − current) / ideal  (can be negative; no cap here)
 *
 * Note: Original Best diaries sum 7 daily pain/well-being scores before ×5/×7.
 * This UI collects one average rating and applies ×5/×7 once (screenshot convention).
 *
 * Bands: <150 remission; 150–450 active; >450 severe. Δ>70 = response (over time).
 */

import type {
  AbdominalMass,
  CdaiBand,
  CdaiComplications,
  CdaiResult,
  PainLevel,
  Sex,
  WeightUnit,
  WellBeingLevel,
} from './types';

export function weightToKg(value: number, unit: WeightUnit): number {
  return unit === 'lb' ? value * 0.45359237 : value;
}

export function weightFromKg(kg: number, unit: WeightUnit): number {
  return unit === 'lb' ? kg / 0.45359237 : kg;
}

export function countComplications(c: CdaiComplications): number {
  return (
    Number(c.arthritis) +
    Number(c.iritis) +
    Number(c.skin) +
    Number(c.anal) +
    Number(c.otherFistula) +
    Number(c.fever)
  );
}

export function computeCdai(input: {
  currentWeightKg: number;
  idealWeightKg: number;
  sex: Sex;
  liquidStools: number;
  antidiarrheal: boolean;
  abdominalPain: PainLevel;
  wellBeing: WellBeingLevel;
  abdominalMass: AbdominalMass;
  hematocrit: number;
  complications: CdaiComplications;
}): number {
  const stools = input.liquidStools * 2;
  const pain = input.abdominalPain * 5;
  const well = input.wellBeing * 7;
  const complications = countComplications(input.complications) * 20;
  const antidiarrheal = (input.antidiarrheal ? 1 : 0) * 30;
  const mass = input.abdominalMass * 10;
  const hctRef = input.sex === 'male' ? 47 : 42;
  const hematocrit = (hctRef - input.hematocrit) * 6;
  const weight =
    (100 * (input.idealWeightKg - input.currentWeightKg)) /
    input.idealWeightKg;
  return (
    stools +
    pain +
    well +
    complications +
    antidiarrheal +
    mass +
    hematocrit +
    weight
  );
}

export function bandForScore(score: number): CdaiBand {
  if (score < 150) return 'remission';
  if (score > 450) return 'severe';
  return 'active';
}

export function formatCdai(score: number): string {
  return String(Math.round(score));
}

export function calculateCdai(input: {
  currentWeight: number;
  idealWeight: number;
  weightUnit: WeightUnit;
  sex: Sex;
  liquidStools: number;
  antidiarrheal: boolean;
  abdominalPain: PainLevel;
  wellBeing: WellBeingLevel;
  abdominalMass: AbdominalMass;
  hematocrit: number;
  complications: CdaiComplications;
}): CdaiResult | null {
  if (
    !(input.currentWeight > 0) ||
    !(input.idealWeight > 0) ||
    input.liquidStools < 0 ||
    !Number.isInteger(input.liquidStools) ||
    input.hematocrit < 0 ||
    input.hematocrit > 100
  ) {
    return null;
  }
  const currentKg = weightToKg(input.currentWeight, input.weightUnit);
  const idealKg = weightToKg(input.idealWeight, input.weightUnit);
  if (!(currentKg > 0) || !(idealKg > 0)) return null;
  const score = computeCdai({
    currentWeightKg: currentKg,
    idealWeightKg: idealKg,
    sex: input.sex,
    liquidStools: input.liquidStools,
    antidiarrheal: input.antidiarrheal,
    abdominalPain: input.abdominalPain,
    wellBeing: input.wellBeing,
    abdominalMass: input.abdominalMass,
    hematocrit: input.hematocrit,
    complications: input.complications,
  });
  if (!Number.isFinite(score)) return null;
  const band = bandForScore(score);
  const interpretation =
    band === 'remission'
      ? 'CDAI < 150: commonly described as remission.'
      : band === 'severe'
        ? 'CDAI > 450: commonly described as severe disease.'
        : 'CDAI 150–450: commonly described as active disease. A decrease >70 points over time is often called clinical response (not shown from a single score).';
  return {
    score,
    formattedScore: formatCdai(score),
    band,
    interpretation,
    disclaimer:
      'Educational CDAI activity index. Does not diagnose Crohn’s disease. Interpret with a qualified gastroenterology clinician; not a treatment order.',
  };
}
