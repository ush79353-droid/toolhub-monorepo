import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { roundMoneyAmount } from '@/tools/shared/convert-currency';
import {
  BEACH_CATEGORIES,
  MODEL_NOTE,
  type BeachCategory,
  type BeachPriceIndexResult,
  type BeachPrices,
  type BreakdownRow,
} from './types';

export function roundMoney(amount: number, currency: SupportedCurrency): number {
  return roundMoneyAmount(amount, currency) ?? 0;
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(roundMoney(amount, currency), currency);
}

export function calculateBeachPriceIndex(prices: BeachPrices): number {
  const values = Object.values(prices);
  if (values.some((value) => !Number.isFinite(value) || value < 0)) {
    throw new Error('Invalid beach expense');
  }
  return values.reduce((total, value) => total + value, 0);
}

export function buildBreakdown(
  prices: BeachPrices,
  currency: SupportedCurrency
): BreakdownRow[] {
  const total = calculateBeachPriceIndex(prices);
  return BEACH_CATEGORIES.map(({ key, label }) => {
    const amount = prices[key];
    const percentage =
      total > 0 ? roundMoney((amount / total) * 100, currency) : null;
    // Keep more precision for % display via round2 separately in UI; store raw %
    return {
      category: key,
      label,
      amount: roundMoney(amount, currency),
      percentage: total > 0 ? Math.round((amount / total) * 10000) / 100 : null,
    };
  });
}

export function largestCategory(prices: BeachPrices): BeachCategory | null {
  let maxKey: BeachCategory | null = null;
  let maxVal = -1;
  for (const { key } of BEACH_CATEGORIES) {
    if (prices[key] > maxVal) {
      maxVal = prices[key];
      maxKey = key;
    }
  }
  return maxKey;
}

export function priceDifference(a: number, b: number): number {
  return a - b;
}

export function percentageDifference(a: number, b: number): number | null {
  if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return null;
  return ((a - b) / b) * 100;
}

export function vacationItemTotal(unitPrice: number, quantity: number): number {
  if (
    !Number.isFinite(unitPrice) ||
    unitPrice < 0 ||
    !Number.isFinite(quantity) ||
    quantity < 0
  ) {
    throw new Error('Invalid vacation item');
  }
  return unitPrice * quantity;
}

export function calculateVacationCost(
  items: Array<{ category: BeachCategory; label: string; unitPrice: number; quantity: number }>,
  additionalDaily: number,
  beachDays: number,
  currency: SupportedCurrency
): {
  itemTotals: BreakdownRow[];
  tripSubtotal: number;
  additionalTotal: number;
  vacationTotal: number;
} {
  const itemTotals: BreakdownRow[] = items.map((item) => ({
    category: item.category,
    label: item.label,
    amount: roundMoney(vacationItemTotal(item.unitPrice, item.quantity), currency),
    percentage: null,
  }));
  const tripSubtotal = itemTotals.reduce((s, r) => s + r.amount, 0);
  const additionalTotal = roundMoney(additionalDaily * beachDays, currency);
  const vacationTotal = roundMoney(tripSubtotal + additionalTotal, currency);
  const withPct = itemTotals.map((row) => ({
    ...row,
    percentage:
      vacationTotal > 0
        ? Math.round((row.amount / vacationTotal) * 10000) / 100
        : null,
  }));
  return {
    itemTotals: withPct,
    tripSubtotal: roundMoney(tripSubtotal, currency),
    additionalTotal,
    vacationTotal,
  };
}

export function calculateBudget(
  totalBudget: number,
  estimatedExpenses: number,
  beachDays: number,
  currency: SupportedCurrency
): {
  remaining: number;
  utilizationPercent: number | null;
  dailyBudget: number | null;
} {
  if (!Number.isFinite(totalBudget) || totalBudget < 0) {
    throw new Error('Invalid budget');
  }
  if (!Number.isFinite(estimatedExpenses) || estimatedExpenses < 0) {
    throw new Error('Invalid expenses');
  }
  const remaining = roundMoney(totalBudget - estimatedExpenses, currency);
  const utilizationPercent =
    totalBudget > 0
      ? Math.round((estimatedExpenses / totalBudget) * 10000) / 100
      : null;
  const dailyBudget =
    beachDays > 0 ? roundMoney(totalBudget / beachDays, currency) : null;
  return { remaining, utilizationPercent, dailyBudget };
}

export function calculateBeachPriceIndexResult(args: {
  currency: SupportedCurrency;
  prices: BeachPrices | null;
  filledCount: number;
  complete: boolean;
  compare: {
    aName: string;
    bName: string;
    aPrices: BeachPrices | null;
    bPrices: BeachPrices | null;
    aComplete: boolean;
    bComplete: boolean;
  } | null;
  vacation: {
    quantities: Record<BeachCategory, number>;
    additionalDaily: number;
    travelers: number;
    beachDays: number;
  } | null;
  budget: { totalBudget: number } | null;
}): BeachPriceIndexResult {
  const currency = args.currency;
  const prices = args.prices ?? {
    sunscreen: 0,
    water: 0,
    beer: 0,
    iceCream: 0,
    lunch: 0,
    facilityFee: 0,
  };
  const total = roundMoney(calculateBeachPriceIndex(prices), currency);
  const breakdown = buildBreakdown(prices, currency);

  let compare: BeachPriceIndexResult['compare'] = null;
  if (args.compare) {
    const aTotal =
      args.compare.aPrices != null
        ? roundMoney(calculateBeachPriceIndex(args.compare.aPrices), currency)
        : null;
    const bTotal =
      args.compare.bPrices != null
        ? roundMoney(calculateBeachPriceIndex(args.compare.bPrices), currency)
        : null;
    let difference: number | null = null;
    let percentDifference: number | null = null;
    let cheaper: 'A' | 'B' | 'tie' | null = null;
    if (aTotal != null && bTotal != null) {
      difference = roundMoney(priceDifference(aTotal, bTotal), currency);
      percentDifference =
        percentageDifference(aTotal, bTotal) != null
          ? Math.round(percentageDifference(aTotal, bTotal)! * 100) / 100
          : null;
      if (aTotal < bTotal) cheaper = 'A';
      else if (bTotal < aTotal) cheaper = 'B';
      else cheaper = 'tie';
    }
    compare = {
      aName: args.compare.aName,
      bName: args.compare.bName,
      aTotal,
      bTotal,
      aComplete: args.compare.aComplete,
      bComplete: args.compare.bComplete,
      difference,
      percentDifference,
      cheaper,
    };
  }

  let vacation: BeachPriceIndexResult['vacation'] = null;
  if (args.vacation && args.prices) {
    const items = BEACH_CATEGORIES.map(({ key, label }) => ({
      category: key,
      label,
      unitPrice: args.prices![key],
      quantity: args.vacation!.quantities[key],
    }));
    const v = calculateVacationCost(
      items,
      args.vacation.additionalDaily,
      args.vacation.beachDays,
      currency
    );
    vacation = {
      enabled: true,
      ...v,
      travelers: args.vacation.travelers,
      beachDays: args.vacation.beachDays,
    };
  }

  let budget: BeachPriceIndexResult['budget'] = null;
  if (args.budget) {
    const estimated =
      vacation?.vacationTotal ?? (args.complete ? total : total);
    const b = calculateBudget(
      args.budget.totalBudget,
      estimated,
      vacation?.beachDays ?? 1,
      currency
    );
    budget = {
      enabled: true,
      totalBudget: roundMoney(args.budget.totalBudget, currency),
      estimatedExpenses: estimated,
      ...b,
    };
  }

  return {
    currency,
    complete: args.complete,
    filledCount: args.filledCount,
    total,
    breakdown,
    largestCategory: args.filledCount > 0 ? largestCategory(prices) : null,
    compare,
    vacation,
    budget,
    explanation: buildExplanation({
      complete: args.complete,
      filledCount: args.filledCount,
      total,
      currency,
      vacationTotal: vacation?.vacationTotal ?? null,
    }),
    modelNote: MODEL_NOTE,
  };
}

function buildExplanation(opts: {
  complete: boolean;
  filledCount: number;
  total: number;
  currency: SupportedCurrency;
  vacationTotal: number | null;
}): string {
  if (opts.filledCount === 0) {
    return 'Enter prices for the six beach-day basket items to calculate the Beach Price Index.';
  }
  const label = opts.complete
    ? `Beach Price Index: ${formatMoney(opts.total, opts.currency)} for the six-item basket.`
    : `Partial subtotal (${opts.filledCount}/6 items filled): ${formatMoney(opts.total, opts.currency)}. Set remaining fields or enter 0 if free/unavailable.`;
  if (opts.vacationTotal != null) {
    return `${label} Separate vacation estimate: ${formatMoney(opts.vacationTotal, opts.currency)} using item quantities.`;
  }
  return label;
}

export function formatResultSummary(
  result: BeachPriceIndexResult,
  pageUrl: string
): string {
  const lines = [
    'Beach Price Index Calculator',
    'Omega Calculators',
    '',
    ...result.breakdown.map(
      (row) =>
        `${row.label}: ${formatMoney(row.amount, result.currency)}`
    ),
    '',
    `${result.complete ? 'Beach Price Index' : 'Partial subtotal'}: ${formatMoney(result.total, result.currency)}`,
  ];
  if (result.compare?.aTotal != null && result.compare.bTotal != null) {
    lines.push(
      '',
      `${result.compare.aName}: ${formatMoney(result.compare.aTotal, result.currency)}`,
      `${result.compare.bName}: ${formatMoney(result.compare.bTotal, result.currency)}`,
      `Difference: ${formatMoney(Math.abs(result.compare.difference ?? 0), result.currency)}`
    );
  }
  if (result.vacation) {
    lines.push(
      '',
      `Vacation estimate: ${formatMoney(result.vacation.vacationTotal, result.currency)}`
    );
  }
  if (result.budget) {
    lines.push(
      `Budget remaining: ${formatMoney(result.budget.remaining, result.currency)}`
    );
  }
  lines.push('', result.modelNote, '', pageUrl);
  return lines.join('\n');
}
