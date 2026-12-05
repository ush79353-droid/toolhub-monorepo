import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type ChartPoint,
  type ExpertVsFresherResult,
  type HigherCostOption,
} from './types';

export function calculateSalaryExpense(
  monthlyWages: number,
  tenureMonths: number
): number {
  return monthlyWages * tenureMonths;
}

export function calculateExpertTotalCost(
  wages: number,
  tenure: number,
  hiring: number
): number {
  return calculateSalaryExpense(wages, tenure) + hiring;
}

export function calculateFresherTotalCost(
  wages: number,
  tenure: number,
  hiring: number,
  training: number
): number {
  return calculateSalaryExpense(wages, tenure) + hiring + training;
}

export function calculateCostDifference(
  expertTotal: number,
  fresherTotal: number
): number {
  return Math.abs(expertTotal - fresherTotal);
}

export function calculatePercentageDifference(
  expertTotal: number,
  fresherTotal: number
): number | null {
  const diff = calculateCostDifference(expertTotal, fresherTotal);
  const denom = Math.min(expertTotal, fresherTotal);
  if (denom === 0) {
    if (diff === 0) return 0;
    return null;
  }
  return (diff / denom) * 100;
}

export function identifyHigherCostOption(
  expertTotal: number,
  fresherTotal: number
): HigherCostOption {
  if (expertTotal > fresherTotal) return 'expert';
  if (fresherTotal > expertTotal) return 'fresher';
  return 'equal';
}

/** Cumulative through month m (1-based); hiring (+ training) counted once at month 1+. */
export function calculateExpertMonthlyCostSeries(
  wages: number,
  hiring: number,
  tenure: number
): ChartPoint['expertCumulative'][] {
  const months = Math.max(0, Math.floor(tenure));
  const series: number[] = [];
  for (let m = 1; m <= months; m += 1) {
    series.push(hiring + wages * m);
  }
  return series;
}

export function calculateFresherMonthlyCostSeries(
  wages: number,
  hiring: number,
  training: number,
  tenure: number
): ChartPoint['fresherCumulative'][] {
  const months = Math.max(0, Math.floor(tenure));
  const fixed = hiring + training;
  const series: number[] = [];
  for (let m = 1; m <= months; m += 1) {
    series.push(fixed + wages * m);
  }
  return series;
}

export function generateCumulativeCostData(
  expertWages: number,
  expertHiring: number,
  expertTenure: number,
  fresherWages: number,
  fresherHiring: number,
  fresherTraining: number,
  fresherTenure: number
): ChartPoint[] {
  const te = Math.max(0, Math.floor(expertTenure));
  const tf = Math.max(0, Math.floor(fresherTenure));
  const maxM = Math.max(te, tf);
  const points: ChartPoint[] = [];
  for (let m = 1; m <= maxM; m += 1) {
    const expertCumulative =
      m <= te
        ? expertHiring + expertWages * m
        : te > 0
          ? expertHiring + expertWages * te
          : expertHiring;
    const fresherCumulative =
      m <= tf
        ? fresherHiring + fresherTraining + fresherWages * m
        : tf > 0
          ? fresherHiring + fresherTraining + fresherWages * tf
          : fresherHiring + fresherTraining;
    points.push({ month: m, expertCumulative, fresherCumulative });
  }
  return points;
}

export function formatHiringCost(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function generateHiringComparison(params: {
  currency: SupportedCurrency;
  expertWages: number;
  expertHiring: number;
  expertTenure: number;
  fresherWages: number;
  fresherHiring: number;
  fresherTraining: number;
  fresherTrainingMonths: number;
  fresherTenure: number;
}): ExpertVsFresherResult {
  const {
    currency,
    expertWages,
    expertHiring,
    expertTenure,
    fresherWages,
    fresherHiring,
    fresherTraining,
    fresherTrainingMonths,
    fresherTenure,
  } = params;

  const expertTotal = calculateExpertTotalCost(
    expertWages,
    expertTenure,
    expertHiring
  );
  const fresherTotal = calculateFresherTotalCost(
    fresherWages,
    fresherTenure,
    fresherHiring,
    fresherTraining
  );
  const absoluteDifference = calculateCostDifference(
    expertTotal,
    fresherTotal
  );
  const percentageDifference = calculatePercentageDifference(
    expertTotal,
    fresherTotal
  );
  const higherCost = identifyHigherCostOption(expertTotal, fresherTotal);

  let comparisonMessage: string;
  if (higherCost === 'equal') {
    comparisonMessage = `Both hiring options have the same total cost (${formatHiringCost(expertTotal, currency)}).`;
  } else if (higherCost === 'expert') {
    comparisonMessage = `Based on the entered costs and employment duration, hiring an expert costs ${formatHiringCost(absoluteDifference, currency)} more than hiring a fresher.`;
  } else {
    comparisonMessage = `Based on the entered costs and employment duration, hiring a fresher costs ${formatHiringCost(absoluteDifference, currency)} more than hiring an expert.`;
  }

  return {
    currency,
    expertWages,
    expertHiring,
    expertTenure,
    expertTotal,
    fresherWages,
    fresherHiring,
    fresherTraining,
    fresherTrainingMonths,
    fresherTenure,
    fresherTotal,
    absoluteDifference,
    percentageDifference,
    higherCost,
    comparisonMessage,
    chartPoints: generateCumulativeCostData(
      expertWages,
      expertHiring,
      expertTenure,
      fresherWages,
      fresherHiring,
      fresherTraining,
      fresherTenure
    ),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ExpertVsFresherResult,
  pageUrl: string
): string {
  const pct =
    result.percentageDifference == null
      ? 'n/a (zero baseline)'
      : `${result.percentageDifference.toFixed(2)}% of lower total`;
  return [
    'Cost of Hiring an Expert vs. Hiring a Fresher Calculator',
    `Currency: ${result.currency}`,
    `Expert: wages ${formatHiringCost(result.expertWages, result.currency)}/mo · hiring ${formatHiringCost(result.expertHiring, result.currency)} · tenure ${result.expertTenure} mo · total ${formatHiringCost(result.expertTotal, result.currency)}`,
    `Fresher: wages ${formatHiringCost(result.fresherWages, result.currency)}/mo · hiring ${formatHiringCost(result.fresherHiring, result.currency)} · training ${formatHiringCost(result.fresherTraining, result.currency)} (${result.fresherTrainingMonths} mo period) · tenure ${result.fresherTenure} mo · total ${formatHiringCost(result.fresherTotal, result.currency)}`,
    `Difference: ${formatHiringCost(result.absoluteDifference, result.currency)} (${pct})`,
    result.comparisonMessage,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
