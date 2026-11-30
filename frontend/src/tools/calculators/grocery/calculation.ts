/**
 * Grocery Calculator — pure budget + shopping math.
 * Period conversions use DAYS_PER_YEAR / WEEKS_PER_YEAR averages.
 */

import {
  formatCurrencyValue,
  getCurrencyFractionDigits,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import {
  BIWEEKS_PER_YEAR,
  DAYS_PER_YEAR,
  WEEKS_PER_YEAR,
  type DiscountType,
  type GroceryBudgetResult,
  type GroceryCategory,
  type GroceryInput,
  type GroceryItemInput,
  type GroceryItemResult,
  type GroceryPeriod,
  type GroceryResult,
  type GroceryShoppingResult,
  type PriceCompareResult,
} from './types';

export function calculateHouseholdSize(
  adults: number,
  children: number,
): number {
  return adults + children;
}

/** Convert any spending amount in a period to monthly. */
export function convertGrocerySpendingToMonthly(
  amount: number,
  period: GroceryPeriod,
): number {
  switch (period) {
    case 'daily':
      return amount * (DAYS_PER_YEAR / 12);
    case 'weekly':
      return amount * (WEEKS_PER_YEAR / 12);
    case 'biweekly':
      return amount * (BIWEEKS_PER_YEAR / 12);
    case 'monthly':
      return amount;
    case 'yearly':
      return amount / 12;
    default:
      return NaN;
  }
}

export function convertMonthlyToPeriod(
  monthly: number,
  period: GroceryPeriod,
): number {
  switch (period) {
    case 'daily':
      return monthly / (DAYS_PER_YEAR / 12);
    case 'weekly':
      return monthly / (WEEKS_PER_YEAR / 12);
    case 'biweekly':
      return monthly / (BIWEEKS_PER_YEAR / 12);
    case 'monthly':
      return monthly;
    case 'yearly':
      return monthly * 12;
    default:
      return NaN;
  }
}

export function calculateMonthlyGrocerySpending(
  amount: number,
  period: GroceryPeriod,
): number {
  return convertGrocerySpendingToMonthly(amount, period);
}

export function calculateYearlyGrocerySpending(monthly: number): number {
  return monthly * 12;
}

export function calculatePerPersonGrocerySpending(
  monthly: number,
  householdSize: number,
): number {
  if (!(householdSize > 0)) return NaN;
  return monthly / householdSize;
}

export function calculateGroceryBudgetFromIncome(
  monthlyIncome: number,
  budgetPercentage: number,
): number {
  return monthlyIncome * (budgetPercentage / 100);
}

export function calculateGrocerySpendingPercentage(
  monthlySpending: number,
  monthlyIncome: number,
): number | null {
  if (!(monthlyIncome > 0)) return null;
  return (monthlySpending / monthlyIncome) * 100;
}

export function calculateGroceryBudgetDifference(
  actual: number,
  target: number,
): { difference: number; percent: number | null; overBudget: boolean } {
  const difference = actual - target;
  const percent = target > 0 ? (difference / target) * 100 : null;
  return { difference, percent, overBudget: difference > 1e-9 };
}

export function calculateGrocerySavings(
  current: number,
  target: number,
): { savings: number; percent: number | null } {
  const savings = current - target;
  const percent = current > 0 ? (savings / current) * 100 : null;
  return { savings, percent };
}

export function calculateGroceryItemSubtotal(
  quantity: number,
  unitPrice: number,
): number {
  return quantity * unitPrice;
}

export function calculateGroceryItemDiscount(
  subtotal: number,
  discountType: DiscountType,
  discountValue: number,
): number {
  if (!(subtotal >= 0) || !(discountValue >= 0)) return NaN;
  let discount =
    discountType === 'percentage'
      ? subtotal * (discountValue / 100)
      : discountValue;
  if (discount > subtotal) discount = subtotal;
  return discount;
}

export function calculateGroceryItemTax(
  taxableAmount: number,
  taxRatePercent: number,
): number {
  return taxableAmount * (taxRatePercent / 100);
}

export function calculateGroceryItemTotal(
  subtotal: number,
  discountAmount: number,
  taxAmount: number,
): number {
  return subtotal - discountAmount + taxAmount;
}

export function calculatePricePerUnit(
  packagePrice: number,
  packageQuantity: number,
): number {
  if (!(packageQuantity > 0)) return NaN;
  return packagePrice / packageQuantity;
}

export function compareGroceryPrices(opts: {
  priceA: number;
  qtyA: number;
  priceB: number;
  qtyB: number;
}): PriceCompareResult {
  const unitA = calculatePricePerUnit(opts.priceA, opts.qtyA);
  const unitB = calculatePricePerUnit(opts.priceB, opts.qtyB);
  const eps = 1e-9 * Math.max(1, unitA, unitB);
  let cheaper: 'A' | 'B' | 'equal' = 'equal';
  if (unitA < unitB - eps) cheaper = 'A';
  else if (unitB < unitA - eps) cheaper = 'B';
  const differencePerUnit = Math.abs(unitA - unitB);
  const base = Math.max(unitA, unitB);
  const percentSavings = base > 0 ? (differencePerUnit / base) * 100 : null;
  return {
    unitA,
    unitB,
    cheaper,
    differencePerUnit,
    percentSavings,
    message:
      cheaper === 'equal'
        ? 'Unit prices are approximately equal.'
        : cheaper === 'A'
          ? 'Store A has the lower unit price (compatible quantities assumed).'
          : 'Store B has the lower unit price (compatible quantities assumed).',
  };
}

export function calculateMealBudget(opts: {
  monthlyBudget: number;
  householdSize: number;
  mealsPerDay: number;
  days: number;
}): number {
  const denom = opts.householdSize * opts.mealsPerDay * opts.days;
  if (!(denom > 0)) return NaN;
  return opts.monthlyBudget / denom;
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency,
): string {
  return formatCurrencyValue(amount, currency);
}

function parseNonNeg(raw: string, allowZero: boolean): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return NaN;
  if (n < 0) return NaN;
  if (!allowZero && n === 0) return NaN;
  if (n > 1e15) return NaN;
  return n;
}

function parseNonNegInt(raw: string, allowZero: boolean): number | null {
  const n = parseNonNeg(raw, allowZero);
  if (n == null || Number.isNaN(n)) return n;
  if (!Number.isInteger(n)) return NaN;
  return n;
}

function buildItem(item: GroceryItemInput): GroceryItemResult | null {
  const qty = parseNonNeg(item.quantity, false);
  const price = parseNonNeg(item.unitPrice, true);
  const disc = parseNonNeg(item.discountValue, true);
  const tax = parseNonNeg(item.taxRate, true);
  if (
    qty == null ||
    price == null ||
    disc == null ||
    tax == null ||
    [qty, price, disc, tax].some((x) => Number.isNaN(x))
  ) {
    return null;
  }
  if (item.discountType === 'percentage' && disc > 100) return null;
  const subtotal = calculateGroceryItemSubtotal(qty, price);
  const discountAmount = calculateGroceryItemDiscount(
    subtotal,
    item.discountType,
    disc,
  );
  const taxableAmount = subtotal - discountAmount;
  const taxAmount = calculateGroceryItemTax(taxableAmount, tax);
  const total = calculateGroceryItemTotal(
    subtotal,
    discountAmount,
    taxAmount,
  );
  return {
    id: item.id,
    name: item.name.trim() || 'Item',
    category: item.category,
    quantity: qty,
    unit: item.unit,
    subtotal,
    discountAmount,
    taxableAmount,
    taxAmount,
    total,
  };
}

function buildBudget(input: GroceryInput): GroceryBudgetResult | null {
  const adults = parseNonNegInt(input.adults, true);
  const children = parseNonNegInt(input.children, true);
  if (
    adults == null ||
    children == null ||
    Number.isNaN(adults) ||
    Number.isNaN(children)
  ) {
    return null;
  }
  const householdSize = calculateHouseholdSize(adults, children);
  if (householdSize < 1) return null;

  const pct = parseNonNeg(input.budgetPercentage, true);
  if (pct == null || Number.isNaN(pct) || pct > 100) return null;

  const incomeRaw = input.monthlyIncome.trim()
    ? parseNonNeg(input.monthlyIncome, true)
    : null;
  if (incomeRaw !== null && Number.isNaN(incomeRaw)) return null;

  const spendRaw = input.spendingAmount.trim()
    ? parseNonNeg(input.spendingAmount, true)
    : null;
  if (spendRaw !== null && Number.isNaN(spendRaw)) return null;

  const monthlySpending =
    spendRaw != null
      ? calculateMonthlyGrocerySpending(spendRaw, input.spendingPeriod)
      : null;

  const monthlyBudgetTarget =
    incomeRaw != null && incomeRaw > 0
      ? calculateGroceryBudgetFromIncome(incomeRaw, pct)
      : null;

  let spendingPercentageOfIncome: number | null = null;
  let budgetDifference: number | null = null;
  let budgetDifferencePercent: number | null = null;
  let overBudget = false;
  let potentialAnnualSavings: number | null = null;
  let spendingPerPerson: number | null = null;
  let yearlySpending: number | null = null;
  let dailySpending: number | null = null;
  let weeklySpending: number | null = null;

  if (monthlySpending != null) {
    yearlySpending = calculateYearlyGrocerySpending(monthlySpending);
    dailySpending = convertMonthlyToPeriod(monthlySpending, 'daily');
    weeklySpending = convertMonthlyToPeriod(monthlySpending, 'weekly');
    spendingPerPerson = calculatePerPersonGrocerySpending(
      monthlySpending,
      householdSize,
    );
    if (incomeRaw != null && incomeRaw > 0) {
      spendingPercentageOfIncome = calculateGrocerySpendingPercentage(
        monthlySpending,
        incomeRaw,
      );
    }
    if (monthlyBudgetTarget != null) {
      const diff = calculateGroceryBudgetDifference(
        monthlySpending,
        monthlyBudgetTarget,
      );
      budgetDifference = diff.difference;
      budgetDifferencePercent = diff.percent;
      overBudget = diff.overBudget;
      if (overBudget) {
        potentialAnnualSavings = diff.difference * 12;
      } else {
        potentialAnnualSavings = 0;
      }
    }
  }

  let mealCost: number | null = null;
  if (input.showMealBudget) {
    const meals = parseNonNeg(input.mealsPerDay, false);
    const days = parseNonNeg(input.mealDaysPerMonth, false);
    const base =
      monthlyBudgetTarget ?? monthlySpending ?? null;
    if (
      base != null &&
      meals != null &&
      days != null &&
      !Number.isNaN(meals) &&
      !Number.isNaN(days)
    ) {
      mealCost = calculateMealBudget({
        monthlyBudget: base,
        householdSize,
        mealsPerDay: meals,
        days,
      });
    }
  }

  let periodSavings: number | null = null;
  let monthlySavingsFromTarget: number | null = null;
  let yearlySavingsFromTarget: number | null = null;
  let savingsPercent: number | null = null;
  if (input.showSavings && spendRaw != null) {
    const target = parseNonNeg(input.targetSpending, true);
    if (target != null && !Number.isNaN(target)) {
      const currentMonthly = calculateMonthlyGrocerySpending(
        spendRaw,
        input.spendingPeriod,
      );
      const targetMonthly = calculateMonthlyGrocerySpending(
        target,
        input.savingsPeriod,
      );
      const s = calculateGrocerySavings(currentMonthly, targetMonthly);
      monthlySavingsFromTarget = s.savings;
      yearlySavingsFromTarget = s.savings * 12;
      periodSavings = convertMonthlyToPeriod(s.savings, input.savingsPeriod);
      savingsPercent = s.percent;
    }
  }

  return {
    householdSize,
    adults,
    children,
    monthlySpending,
    yearlySpending,
    dailySpending,
    weeklySpending,
    spendingPerPerson,
    monthlyBudgetTarget,
    spendingPercentageOfIncome,
    budgetDifference,
    budgetDifferencePercent,
    overBudget,
    potentialAnnualSavings,
    mealCost: mealCost != null && Number.isFinite(mealCost) ? mealCost : null,
    periodSavings,
    monthlySavingsFromTarget,
    yearlySavingsFromTarget,
    savingsPercent,
  };
}

function buildShopping(input: GroceryInput): GroceryShoppingResult | null {
  if (input.items.length === 0) {
    return {
      items: [],
      itemCount: 0,
      totalQuantity: 0,
      subtotal: 0,
      totalDiscount: 0,
      totalTax: 0,
      grandTotal: 0,
      remainingBudget: null,
      overBudgetAmount: null,
      categoryTotals: {},
      chartPoints: [],
    };
  }

  const items: GroceryItemResult[] = [];
  for (const raw of input.items) {
    const built = buildItem(raw);
    if (!built) return null;
    items.push(built);
  }

  const subtotal = items.reduce((s, i) => s + i.subtotal, 0);
  const totalDiscount = items.reduce((s, i) => s + i.discountAmount, 0);
  const totalTax = items.reduce((s, i) => s + i.taxAmount, 0);
  const grandTotal = subtotal - totalDiscount + totalTax;
  const totalQuantity = items.reduce((s, i) => s + i.quantity, 0);

  const categoryTotals: Partial<Record<GroceryCategory, number>> = {};
  for (const i of items) {
    categoryTotals[i.category] = (categoryTotals[i.category] ?? 0) + i.total;
  }

  const chartPoints = Object.entries(categoryTotals)
    .filter(([, v]) => (v ?? 0) > 0)
    .map(([k, v]) => ({ label: k, value: v as number }))
    .sort((a, b) => b.value - a.value);

  let remainingBudget: number | null = null;
  let overBudgetAmount: number | null = null;
  if (input.shoppingBudget.trim()) {
    const b = parseNonNeg(input.shoppingBudget, true);
    if (b == null || Number.isNaN(b)) return null;
    remainingBudget = b - grandTotal;
    overBudgetAmount = remainingBudget < 0 ? -remainingBudget : 0;
  }

  return {
    items,
    itemCount: items.length,
    totalQuantity,
    subtotal,
    totalDiscount,
    totalTax,
    grandTotal,
    remainingBudget,
    overBudgetAmount,
    categoryTotals,
    chartPoints,
  };
}

export function calculateGrocery(input: GroceryInput): GroceryResult | null {
  const warnings: string[] = [
    'Budget percentages and presets are customizable assumptions — not official cost-of-living statistics.',
    'Tax and discount order: discount first, then tax on the discounted subtotal (illustrative; local rules may differ).',
    'Currency selection changes denomination only (no FX conversion).',
    'Price comparison requires compatible package quantities in the same measurement dimension.',
  ];

  const budget = buildBudget(input);
  if (!budget) return null;

  const shopping =
    input.mode === 'shopping' || input.items.length > 0
      ? buildShopping(input)
      : null;
  if (input.mode === 'shopping' && shopping == null) return null;

  let priceCompare: PriceCompareResult | null = null;
  if (input.showPriceCompare) {
    const pa = parseNonNeg(input.storeAPrice, false);
    const qa = parseNonNeg(input.storeAQty, false);
    const pb = parseNonNeg(input.storeBPrice, false);
    const qb = parseNonNeg(input.storeBQty, false);
    if (
      pa != null &&
      qa != null &&
      pb != null &&
      qb != null &&
      ![pa, qa, pb, qb].some((x) => Number.isNaN(x))
    ) {
      priceCompare = compareGroceryPrices({
        priceA: pa,
        qtyA: qa,
        priceB: pb,
        qtyB: qb,
      });
    }
  }

  const money = (n: number) => formatMoney(n, input.currency);
  const formulaSteps: string[] = [];
  formulaSteps.push(
    `Household size = ${budget.adults} adults + ${budget.children} children = ${budget.householdSize}`,
  );
  if (budget.monthlyBudgetTarget != null) {
    formulaSteps.push(
      `Income-based target = income × ${fmt(Number(input.budgetPercentage) || 0, 1)}% = ${money(budget.monthlyBudgetTarget)}/month`,
    );
  }
  if (budget.monthlySpending != null) {
    formulaSteps.push(
      `Monthly spending (from ${input.spendingPeriod}) = ${money(budget.monthlySpending)}`,
    );
  }
  if (budget.budgetDifference != null) {
    formulaSteps.push(
      `Difference (actual − target) = ${money(budget.budgetDifference)}`,
    );
  }
  if (shopping && input.mode === 'shopping') {
    formulaSteps.push(
      `Cart: subtotal ${money(shopping.subtotal)} − discount ${money(shopping.totalDiscount)} + tax ${money(shopping.totalTax)} = ${money(shopping.grandTotal)}`,
    );
  }

  const explanation =
    input.mode === 'budget'
      ? budget.monthlyBudgetTarget != null
        ? `Income-based grocery budget target: ${money(budget.monthlyBudgetTarget)}/month (${input.budgetPercentage}% of income).`
        : budget.monthlySpending != null
          ? `Estimated monthly grocery spending: ${money(budget.monthlySpending)} (${money(budget.spendingPerPerson ?? 0)}/person).`
          : 'Enter spending and/or income to estimate a grocery budget.'
      : shopping
        ? `Shopping total: ${money(shopping.grandTotal)} for ${shopping.itemCount} item(s).`
        : 'Add grocery items to calculate shopping cost.';

  return {
    currency: input.currency,
    mode: input.mode,
    budget,
    shopping: input.mode === 'shopping' ? shopping : shopping,
    priceCompare,
    explanation,
    warnings,
    formulaSteps,
  };
}

export { getCurrencyFractionDigits };
