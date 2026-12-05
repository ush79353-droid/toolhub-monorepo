import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  AVG_DAYS_PER_MONTH,
  DAILY_USAGE_BY_AGE,
  DIAPER_SIZE_RANGES,
  DISCLAIMER,
  LB_PER_KG,
  MODEL_NOTE,
  type AgeUnit,
  type DiaperResult,
  type DiaperSize,
  type DiaperSizeSelection,
  type PeriodUnit,
  type WeightUnit,
} from './types';

export function normalizeAgeToMonths(age: number, unit: AgeUnit): number {
  if (!Number.isFinite(age) || !(age > 0)) {
    throw new Error('Please enter a valid baby age.');
  }
  return unit === 'years' ? age * 12 : age;
}

export function normalizePeriodToDays(
  period: number,
  unit: PeriodUnit
): number {
  if (!Number.isFinite(period) || !(period > 0)) {
    throw new Error('Please enter a valid time period.');
  }
  if (unit === 'days') return period;
  if (unit === 'weeks') return period * 7;
  return period * AVG_DAYS_PER_MONTH;
}

export function normalizeWeightToKg(
  weight: number,
  unit: WeightUnit
): number {
  if (!Number.isFinite(weight) || !(weight > 0)) {
    throw new Error('Please enter a valid baby weight.');
  }
  return unit === 'lb' ? weight / LB_PER_KG : weight;
}

function sizeLabel(size: DiaperSize): string {
  return DIAPER_SIZE_RANGES.find((r) => r.size === size)?.label ?? size;
}

/**
 * Prefer the largest size whose min ≤ weight and (max is null or weight ≤ max).
 * Overlaps resolved toward the higher size when both fit.
 */
export function recommendDiaperSize(weightKg: number): DiaperSize {
  if (!Number.isFinite(weightKg) || !(weightKg > 0)) {
    throw new Error('Please enter a valid baby weight.');
  }
  let match: DiaperSize = 'newborn';
  for (const row of DIAPER_SIZE_RANGES) {
    const underMax = row.maxKg == null || weightKg <= row.maxKg;
    if (weightKg >= row.minKg && underMax) {
      match = row.size;
    }
  }
  // Above all capped ranges → size 6/7
  const last = DIAPER_SIZE_RANGES[DIAPER_SIZE_RANGES.length - 1];
  if (weightKg >= last.minKg) match = last.size;
  return match;
}

export function isNearSizeTransition(weightKg: number): boolean {
  for (const row of DIAPER_SIZE_RANGES) {
    if (row.maxKg == null) continue;
    const dist = Math.abs(weightKg - row.maxKg);
    if (dist <= 0.4) return true;
    const distMin = Math.abs(weightKg - row.minKg);
    if (row.minKg > 0 && distMin <= 0.4) return true;
  }
  return false;
}

export function getDailyDiaperUsage(ageMonths: number): number {
  for (const band of DAILY_USAGE_BY_AGE) {
    if (ageMonths < band.maxMonthsExclusive) return band.daily;
  }
  return DAILY_USAGE_BY_AGE[DAILY_USAGE_BY_AGE.length - 1].daily;
}

export function calculateTotalDiapers(
  dailyUsage: number,
  periodDays: number
): number {
  if (!(dailyUsage > 0) || !(periodDays > 0)) {
    throw new Error('Invalid diaper requirement inputs.');
  }
  return Math.ceil(dailyUsage * periodDays - 1e-12);
}

export function calculateAdditionalDiapers(
  totalDiapers: number,
  availableDiapers: number
): number {
  if (availableDiapers < 0) {
    throw new Error('Please enter a valid number of available diapers.');
  }
  return Math.max(0, totalDiapers - availableDiapers);
}

export function calculateBoxesRequired(
  additionalDiapers: number,
  diapersPerBox: number
): number {
  if (!(diapersPerBox > 0) || !Number.isInteger(diapersPerBox)) {
    throw new Error('Please enter the number of diapers in a box.');
  }
  if (additionalDiapers <= 0) return 0;
  return Math.ceil(additionalDiapers / diapersPerBox - 1e-12);
}

export function calculateTotalCost(
  boxesRequired: number,
  costPerBox: number
): number {
  if (!(costPerBox >= 0) || !Number.isFinite(costPerBox)) {
    throw new Error('Invalid cost per box.');
  }
  return boxesRequired * costPerBox;
}

export function calculateDiaperRequirements(input: {
  age: number;
  ageUnit: AgeUnit;
  period: number;
  periodUnit: PeriodUnit;
  availableDiapers: number;
  babyWeight: number;
  weightUnit: WeightUnit;
  diaperSize: DiaperSizeSelection;
  diapersPerBox: number;
  costPerBox: number | null;
  currency: SupportedCurrency;
  dailyUsageOverride: number | null;
}): DiaperResult {
  const normalizedAgeMonths = normalizeAgeToMonths(input.age, input.ageUnit);
  const normalizedPeriodDays = normalizePeriodToDays(
    input.period,
    input.periodUnit
  );
  const normalizedWeightKg = normalizeWeightToKg(
    input.babyWeight,
    input.weightUnit
  );
  const recommendedDiaperSize = recommendDiaperSize(normalizedWeightKg);
  const selectedSize =
    input.diaperSize === 'auto' ? recommendedDiaperSize : input.diaperSize;
  const sizeMismatch =
    input.diaperSize !== 'auto' && input.diaperSize !== recommendedDiaperSize;

  let estimatedDailyUsage: number;
  let dailyUsageSource: 'age-band' | 'override';
  if (input.dailyUsageOverride != null) {
    estimatedDailyUsage = input.dailyUsageOverride;
    dailyUsageSource = 'override';
  } else {
    estimatedDailyUsage = getDailyDiaperUsage(normalizedAgeMonths);
    dailyUsageSource = 'age-band';
  }

  const totalEstimatedDiapers = calculateTotalDiapers(
    estimatedDailyUsage,
    normalizedPeriodDays
  );
  const additionalDiapersRequired = calculateAdditionalDiapers(
    totalEstimatedDiapers,
    input.availableDiapers
  );
  const boxesRequired = calculateBoxesRequired(
    additionalDiapersRequired,
    input.diapersPerBox
  );

  const costPerBox = input.costPerBox;
  const estimatedTotalCost =
    costPerBox == null
      ? null
      : calculateTotalCost(boxesRequired, costPerBox);
  const formattedTotalCost =
    estimatedTotalCost == null
      ? '—'
      : formatCurrencyValue(estimatedTotalCost, input.currency);

  return {
    normalizedAgeMonths,
    normalizedPeriodDays,
    normalizedWeightKg,
    recommendedDiaperSize,
    recommendedSizeLabel: sizeLabel(recommendedDiaperSize),
    selectedSizeLabel: sizeLabel(selectedSize),
    sizeMismatch,
    nearTransition: isNearSizeTransition(normalizedWeightKg),
    estimatedDailyUsage,
    dailyUsageSource,
    totalEstimatedDiapers,
    availableDiapers: input.availableDiapers,
    additionalDiapersRequired,
    diapersPerBox: input.diapersPerBox,
    boxesRequired,
    costPerBox,
    estimatedTotalCost,
    formattedTotalCost,
    primaryLabel: `${additionalDiapersRequired} more · ${boxesRequired} box${boxesRequired === 1 ? '' : 'es'}`,
    secondaryLines: [
      `Age: ${Math.round(normalizedAgeMonths * 100) / 100} months`,
      `Weight: ${Math.round(normalizedWeightKg * 100) / 100} kg`,
      `Recommended size: ${sizeLabel(recommendedDiaperSize)}`,
      `Selected size: ${sizeLabel(selectedSize)}`,
      `Daily usage: ${estimatedDailyUsage} (${dailyUsageSource})`,
      `Period: ${Math.round(normalizedPeriodDays * 100) / 100} days`,
      `Total estimated: ${totalEstimatedDiapers}`,
      `Available: ${input.availableDiapers}`,
      `Additional needed: ${additionalDiapersRequired}`,
      `Diapers/box: ${input.diapersPerBox}`,
      `Boxes required: ${boxesRequired}`,
      estimatedTotalCost == null
        ? 'Total cost: — (enter cost per box)'
        : `Total cost: ${formattedTotalCost}`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DiaperResult,
  pageUrl: string
): string {
  return [
    'Diaper Calculator — Omega Calculators',
    '',
    result.primaryLabel,
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
