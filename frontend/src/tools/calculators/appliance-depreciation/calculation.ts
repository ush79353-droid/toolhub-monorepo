/**
 * Appliance depreciation — pure math.
 * Declining balance: V = max(S, C(1−r)^t)
 * Straight line: V = max(S, C − ((C−S)/L)·t)
 */

import {
  getCurrencyFractionDigits,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import type {
  ApplianceCondition,
  ApplianceType,
  DepreciationMethod,
  DepreciationScheduleRow,
  ApplianceDepreciationResult,
} from './types';
import { APPLIANCE_LABELS, CONDITION_LABELS, METHOD_LABELS } from './types';

export function ageToYears(age: number, unit: 'years' | 'months'): number {
  return unit === 'months' ? age / 12 : age;
}

export function calculateDecliningBalance(
  cost: number,
  rate: number,
  ageYears: number,
  residual = 0,
): number {
  if (ageYears <= 0) return Math.max(residual, cost);
  if (rate >= 1) return Math.max(0, residual);
  const retention = 1 - rate;
  const raw = cost * Math.pow(retention, ageYears);
  return Math.max(residual, Math.max(0, raw));
}

export function calculateStraightLine(
  cost: number,
  residual: number,
  usefulLifeYears: number,
  ageYears: number,
): number {
  if (usefulLifeYears <= 0) return Math.max(residual, cost);
  if (ageYears <= 0) return Math.max(residual, cost);
  const annual = (cost - residual) / usefulLifeYears;
  return Math.max(residual, cost - annual * ageYears);
}

export function calculateAccumulatedDepreciation(
  cost: number,
  currentValue: number,
): number {
  return Math.max(0, cost - currentValue);
}

export function calculateRemainingPercentage(
  cost: number,
  currentValue: number,
): number {
  if (cost <= 0) return 0;
  return (currentValue / cost) * 100;
}

export function generateDepreciationSchedule(args: {
  method: DepreciationMethod;
  cost: number;
  rate: number;
  residual: number;
  usefulLifeYears: number;
  ageYears: number;
}): DepreciationScheduleRow[] {
  const { method, cost, rate, residual, usefulLifeYears, ageYears } = args;
  const horizon = Math.max(
    1,
    Math.ceil(Math.max(ageYears, usefulLifeYears, 1)),
  );
  const years = Math.min(40, Math.max(horizon, Math.ceil(ageYears) || 1));
  const rows: DepreciationScheduleRow[] = [];
  let opening = cost;
  let accumulated = 0;

  for (let y = 1; y <= years; y++) {
    let closing: number;
    if (method === 'declining-balance') {
      closing = calculateDecliningBalance(cost, rate, y, residual);
    } else {
      closing = calculateStraightLine(cost, residual, usefulLifeYears, y);
    }
    const dep = Math.max(0, opening - closing);
    accumulated += dep;
    rows.push({
      year: y,
      openingValue: opening,
      depreciation: dep,
      closingValue: closing,
      accumulatedDepreciation: accumulated,
    });
    opening = closing;
  }
  return rows;
}

export function buildChartPoints(args: {
  method: DepreciationMethod;
  cost: number;
  rate: number;
  residual: number;
  usefulLifeYears: number;
  ageYears: number;
}): { year: number; value: number }[] {
  const horizon = Math.max(
    Math.ceil(args.ageYears) + 2,
    Math.ceil(args.usefulLifeYears),
    5,
  );
  const maxY = Math.min(25, Math.max(5, horizon));
  const points: { year: number; value: number }[] = [
    { year: 0, value: args.cost },
  ];
  for (let y = 1; y <= maxY; y++) {
    const value =
      args.method === 'declining-balance'
        ? calculateDecliningBalance(args.cost, args.rate, y, args.residual)
        : calculateStraightLine(
            args.cost,
            args.residual,
            args.usefulLifeYears,
            y,
          );
    points.push({ year: y, value });
  }
  return points;
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency,
): string {
  const digits = Math.max(2, getCurrencyFractionDigits(currency));
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(amount);
  } catch {
    return `${amount.toFixed(digits)} ${currency}`;
  }
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function calculateApplianceDepreciation(args: {
  applianceType: ApplianceType;
  method: DepreciationMethod;
  startingValue: number;
  ageYears: number;
  annualRatePercent: number;
  usefulLifeYears: number;
  residualValue: number;
  originalPurchasePrice: number | null;
  condition: ApplianceCondition;
  currency: SupportedCurrency;
}): ApplianceDepreciationResult {
  const rate = args.annualRatePercent / 100;
  const residual = Math.max(0, Math.min(args.residualValue, args.startingValue));

  const currentValue =
    args.method === 'declining-balance'
      ? calculateDecliningBalance(
          args.startingValue,
          rate,
          args.ageYears,
          residual,
        )
      : calculateStraightLine(
          args.startingValue,
          residual,
          args.usefulLifeYears,
          args.ageYears,
        );

  const accumulatedDepreciation = calculateAccumulatedDepreciation(
    args.startingValue,
    currentValue,
  );
  const remainingPercentage = calculateRemainingPercentage(
    args.startingValue,
    currentValue,
  );
  const depreciatedPercentage = 100 - remainingPercentage;

  const schedule = generateDepreciationSchedule({
    method: args.method,
    cost: args.startingValue,
    rate,
    residual,
    usefulLifeYears: args.usefulLifeYears,
    ageYears: args.ageYears,
  });

  const chartPoints = buildChartPoints({
    method: args.method,
    cost: args.startingValue,
    rate,
    residual,
    usefulLifeYears: args.usefulLifeYears,
    ageYears: args.ageYears,
  });

  const warnings: string[] = [
    'Estimated current value is an approximate shopping/planning figure — not an insurance payout, tax determination, or guaranteed resale price.',
    'Illustrative depreciation rates differ by market, condition, brand, and valuation method.',
  ];

  if (args.ageYears > args.usefulLifeYears) {
    warnings.push(
      'Age exceeds assumed useful life — value is floored at residual (if set) under the selected method assumptions.',
    );
  }

  if (args.condition === 'poor' || args.condition === 'fair') {
    warnings.push(
      `Condition marked ${CONDITION_LABELS[args.condition]} — qualitative only; no automatic price multiplier was applied.`,
    );
  }

  const formulaSteps: string[] = [
    `Appliance: ${APPLIANCE_LABELS[args.applianceType]}`,
    `Method: ${METHOD_LABELS[args.method]}`,
    `Starting C = ${fmt(args.startingValue, 2)} · age t = ${fmt(args.ageYears, 4)} yr`,
  ];

  if (args.method === 'declining-balance') {
    formulaSteps.push(
      `V = max(S, C(1−r)^t) with r = ${fmt(args.annualRatePercent, 2)}%`,
    );
  } else {
    formulaSteps.push(
      `Annual = (C−S)/L · V = max(S, C − annual·t)`,
    );
  }
  formulaSteps.push(
    `V ≈ ${fmt(currentValue, 2)} · D = C−V ≈ ${fmt(accumulatedDepreciation, 2)} · remaining ${fmt(remainingPercentage, 2)}%`,
  );

  const explanation = `${APPLIANCE_LABELS[args.applianceType]} after ${fmt(args.ageYears, 2)} years (${METHOD_LABELS[args.method]}): estimated value ${formatMoney(currentValue, args.currency)} (${fmt(remainingPercentage, 2)}% of starting value).`;

  return {
    applianceType: args.applianceType,
    method: args.method,
    startingValue: args.startingValue,
    ageYears: args.ageYears,
    annualRate: rate,
    usefulLifeYears: args.usefulLifeYears,
    residualValue: residual,
    currentValue,
    accumulatedDepreciation,
    remainingPercentage,
    depreciatedPercentage,
    originalPurchasePrice: args.originalPurchasePrice,
    condition: args.condition,
    currency: args.currency,
    schedule,
    chartPoints,
    explanation,
    warnings,
    formulaSteps,
  };
}
