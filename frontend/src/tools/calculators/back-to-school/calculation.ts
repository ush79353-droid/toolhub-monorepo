/**
 * Back-to-school budget — pure math.
 * Item: C = max(0, Q×P×(1−D%) − fixed)
 * Recurring: season = netPeriod × periods (weekly/monthly)
 * Utilization unavailable when planned budget is 0.
 */

import {
  formatCurrencyValue,
  getCurrencyFractionDigits,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import type {
  BudgetStatus,
  ExpenseCategory,
  CostFrequency,
  ItemResult,
  BackToSchoolResult,
} from './types';
import { CATEGORIES, CATEGORY_LABELS } from './types';

export interface NumericItem {
  id: string;
  name: string;
  category: ExpenseCategory;
  quantity: number;
  unitPrice: number;
  discountPercent: number;
  fixedDiscount: number;
  purchased: boolean;
  frequency: CostFrequency;
  periods: number;
}

export interface NumericBudgetInput {
  plannedBudget: number;
  currency: SupportedCurrency;
  numberOfStudents: number;
  currentSavings: number;
  schoolStartDate: string | null;
  /** Calendar "today" for weeks remaining (ISO date YYYY-MM-DD optional override). */
  asOfDate?: string | null;
  items: readonly NumericItem[];
}

export function calculateItemSubtotal(
  quantity: number,
  unitPrice: number,
  discountPercent: number,
  fixedDiscount = 0,
): number {
  const gross = quantity * unitPrice;
  const afterPct = gross * (1 - discountPercent / 100);
  return Math.max(0, afterPct - Math.max(0, fixedDiscount));
}

export function calculateDiscountSavings(
  quantity: number,
  unitPrice: number,
  discountPercent: number,
  fixedDiscount = 0,
): number {
  const gross = quantity * unitPrice;
  const net = calculateItemSubtotal(
    quantity,
    unitPrice,
    discountPercent,
    fixedDiscount,
  );
  return Math.max(0, gross - net);
}

export function expandSeasonCost(
  netPeriodCost: number,
  frequency: CostFrequency,
  periods: number,
): number {
  if (frequency === 'one-time') return netPeriodCost;
  return netPeriodCost * Math.max(0, periods);
}

export function calculateCategoryTotal(
  items: readonly { category: ExpenseCategory; seasonCost: number }[],
  category: ExpenseCategory,
): number {
  return items
    .filter((i) => i.category === category)
    .reduce((s, i) => s + i.seasonCost, 0);
}

export function calculateTotalSchoolCost(
  categoryTotals: Record<ExpenseCategory, number>,
): number {
  return CATEGORIES.reduce((s, c) => s + categoryTotals[c], 0);
}

export function calculateRemainingBudget(
  plannedBudget: number,
  totalCost: number,
): number {
  return plannedBudget - totalCost;
}

export function calculateBudgetUtilization(
  totalCost: number,
  plannedBudget: number,
): number | null {
  if (!(plannedBudget > 0)) return null;
  return (totalCost / plannedBudget) * 100;
}

export function calculateCostPerStudent(
  totalCost: number,
  students: number,
): number {
  return totalCost / students;
}

export function calculateCategoryPercentages(
  categoryTotals: Record<ExpenseCategory, number>,
  totalCost: number,
): Record<ExpenseCategory, number | null> {
  const out = {} as Record<ExpenseCategory, number | null>;
  for (const c of CATEGORIES) {
    out[c] = totalCost > 0 ? (categoryTotals[c] / totalCost) * 100 : null;
  }
  return out;
}

export function calculateSavingsRequired(
  totalCost: number,
  currentSavings: number,
): number {
  return Math.max(0, totalCost - currentSavings);
}

/** Whole weeks remaining; null if no date; 0 if start ≤ asOf. */
export function calculateWeeksUntilSchool(
  schoolStartDate: string,
  asOfDate?: string | null,
): number | null {
  const start = parseIsoDate(schoolStartDate);
  if (!start) return null;
  const asOf = asOfDate ? parseIsoDate(asOfDate) : startOfUtcDay(new Date());
  if (!asOf) return null;
  const ms = start.getTime() - asOf.getTime();
  if (ms <= 0) return 0;
  return Math.ceil(ms / (7 * 24 * 60 * 60 * 1000));
}

export function calculateWeeklySavingsTarget(
  savingsNeeded: number,
  weeks: number | null,
): number | null {
  if (weeks === null) return null;
  if (weeks <= 0) return savingsNeeded > 0 ? null : 0;
  return savingsNeeded / weeks;
}

function parseIsoDate(raw: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== mo - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

function startOfUtcDay(d: Date): Date {
  return new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()),
  );
}

function buildItemResult(item: NumericItem): ItemResult {
  const originalPeriodCost = item.quantity * item.unitPrice;
  const netPeriodCost = calculateItemSubtotal(
    item.quantity,
    item.unitPrice,
    item.discountPercent,
    item.fixedDiscount,
  );
  const seasonCost = expandSeasonCost(
    netPeriodCost,
    item.frequency,
    item.periods,
  );
  const periodSavings = calculateDiscountSavings(
    item.quantity,
    item.unitPrice,
    item.discountPercent,
    item.fixedDiscount,
  );
  const discountSavings = expandSeasonCost(
    periodSavings,
    item.frequency,
    item.periods,
  );
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
    discountPercent: item.discountPercent,
    fixedDiscount: item.fixedDiscount,
    frequency: item.frequency,
    periods: item.periods,
    originalPeriodCost,
    netPeriodCost,
    seasonCost,
    discountSavings,
    purchased: item.purchased,
  };
}

export function calculateBackToSchoolBudget(
  input: NumericBudgetInput,
): BackToSchoolResult | null {
  if (!Number.isFinite(input.plannedBudget) || input.plannedBudget < 0) {
    return null;
  }
  if (
    !Number.isFinite(input.numberOfStudents) ||
    !(input.numberOfStudents > 0) ||
    !Number.isInteger(input.numberOfStudents)
  ) {
    return null;
  }
  if (!Number.isFinite(input.currentSavings) || input.currentSavings < 0) {
    return null;
  }

  const itemResults: ItemResult[] = [];
  for (const item of input.items) {
    if (
      !Number.isFinite(item.quantity) ||
      !Number.isFinite(item.unitPrice) ||
      !Number.isFinite(item.discountPercent) ||
      !Number.isFinite(item.fixedDiscount) ||
      !Number.isFinite(item.periods)
    ) {
      return null;
    }
    itemResults.push(buildItemResult(item));
  }

  const categoryTotals = {} as Record<ExpenseCategory, number>;
  for (const c of CATEGORIES) {
    categoryTotals[c] = calculateCategoryTotal(itemResults, c);
  }

  const totalCost = calculateTotalSchoolCost(categoryTotals);
  const remainingBudget = calculateRemainingBudget(
    input.plannedBudget,
    totalCost,
  );
  const overBudgetAmount = Math.max(0, -remainingBudget);
  const utilizationPercent = calculateBudgetUtilization(
    totalCost,
    input.plannedBudget,
  );
  const costPerStudent = calculateCostPerStudent(
    totalCost,
    input.numberOfStudents,
  );
  const discountSavings = itemResults.reduce(
    (s, i) => s + i.discountSavings,
    0,
  );
  const savingsRequired = calculateSavingsRequired(
    totalCost,
    input.currentSavings,
  );
  const weeksUntilSchool = input.schoolStartDate
    ? calculateWeeksUntilSchool(input.schoolStartDate, input.asOfDate)
    : null;
  const weeklySavingsTarget = calculateWeeklySavingsTarget(
    savingsRequired,
    weeksUntilSchool,
  );

  let budgetStatus: BudgetStatus;
  let statusMessage: string;
  if (remainingBudget > 0) {
    budgetStatus = 'under';
    statusMessage = `You have ${formatMoney(remainingBudget, input.currency)} remaining.`;
  } else if (remainingBudget === 0) {
    budgetStatus = 'balanced';
    statusMessage =
      'Your estimated expenses match your planned budget.';
  } else {
    budgetStatus = 'over';
    statusMessage = `Your spending exceeds your budget by ${formatMoney(overBudgetAmount, input.currency)}.`;
  }

  let highestCategory: ExpenseCategory | null = null;
  let highest = -1;
  for (const c of CATEGORIES) {
    if (categoryTotals[c] > highest) {
      highest = categoryTotals[c];
      highestCategory = c;
    }
  }
  if (totalCost <= 0) highestCategory = null;

  const purchasedCount = itemResults.filter((i) => i.purchased).length;
  const remainingCount = itemResults.length - purchasedCount;
  const purchasedSpending = itemResults
    .filter((i) => i.purchased)
    .reduce((s, i) => s + i.seasonCost, 0);
  const remainingShoppingCost = totalCost - purchasedSpending;

  const warnings: string[] = [];
  if (weeksUntilSchool === 0 && savingsRequired > 0) {
    warnings.push(
      'School start is today or in the past — weekly savings target is unavailable; save the remaining amount now.',
    );
  }
  if (input.plannedBudget === 0) {
    warnings.push('Planned budget is zero — utilization is unavailable.');
  }

  return {
    currency: input.currency,
    plannedBudget: input.plannedBudget,
    numberOfStudents: input.numberOfStudents,
    currentSavings: input.currentSavings,
    schoolStartDate: input.schoolStartDate,
    weeksUntilSchool,
    itemResults,
    categoryTotals,
    categoryPercents: calculateCategoryPercentages(categoryTotals, totalCost),
    totalCost,
    remainingBudget,
    overBudgetAmount,
    utilizationPercent,
    costPerStudent,
    discountSavings,
    savingsRequired,
    weeklySavingsTarget,
    budgetStatus,
    statusMessage,
    highestCategory,
    purchasedCount,
    remainingCount,
    purchasedSpending,
    remainingShoppingCost,
    warnings,
  };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency,
): string {
  return formatCurrencyValue(amount, currency);
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  return n.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function roundMoney(
  amount: number,
  currency: SupportedCurrency,
): number {
  const d = getCurrencyFractionDigits(currency);
  const f = 10 ** d;
  return Math.round(amount * f) / f;
}

export { CATEGORY_LABELS };
