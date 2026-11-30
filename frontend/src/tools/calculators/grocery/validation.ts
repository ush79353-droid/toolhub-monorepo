import { calculateGrocery } from './calculation';
import type {
  GroceryFieldErrors,
  GroceryInput,
  GroceryResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN;
}

export function validateGroceryInputs(input: GroceryInput): GroceryFieldErrors {
  const errors: GroceryFieldErrors = {};

  const adults = parseNum(input.adults);
  if (adults === null) errors.adults = 'Number of adults is required.';
  else if (Number.isNaN(adults) || adults < 0 || !Number.isInteger(adults))
    errors.adults = 'Adults must be a whole number ≥ 0.';

  const children = parseNum(input.children);
  if (children === null) errors.children = 'Number of children is required.';
  else if (
    Number.isNaN(children) ||
    children < 0 ||
    !Number.isInteger(children)
  )
    errors.children = 'Children must be a whole number ≥ 0.';

  if (
    adults != null &&
    children != null &&
    !Number.isNaN(adults) &&
    !Number.isNaN(children) &&
    adults + children < 1
  ) {
    errors.form = 'Household must include at least one person.';
  }

  const pct = parseNum(input.budgetPercentage);
  if (pct === null) errors.budgetPercentage = 'Budget percentage is required.';
  else if (Number.isNaN(pct) || pct < 0 || pct > 100)
    errors.budgetPercentage = 'Budget percentage must be 0–100.';

  if (input.monthlyIncome.trim()) {
    const inc = parseNum(input.monthlyIncome);
    if (inc === null || Number.isNaN(inc) || inc < 0)
      errors.monthlyIncome = 'Monthly income cannot be negative.';
  }

  if (input.spendingAmount.trim()) {
    const s = parseNum(input.spendingAmount);
    if (s === null || Number.isNaN(s) || s < 0)
      errors.spendingAmount = 'Spending cannot be negative.';
  }

  if (input.mode === 'shopping') {
    if (input.shoppingBudget.trim()) {
      const b = parseNum(input.shoppingBudget);
      if (b === null || Number.isNaN(b) || b < 0)
        errors.shoppingBudget = 'Shopping budget cannot be negative.';
    }

    const items: NonNullable<GroceryFieldErrors['items']> = {};
    for (const item of input.items) {
      const row: NonNullable<GroceryFieldErrors['items']>[string] = {};
      if (!item.name.trim()) row.name = 'Item name is required.';
      const q = parseNum(item.quantity);
      if (q === null) row.quantity = 'Quantity is required.';
      else if (Number.isNaN(q) || q <= 0)
        row.quantity = 'Quantity must be greater than zero.';
      const p = parseNum(item.unitPrice);
      if (p === null) row.unitPrice = 'Unit price is required.';
      else if (Number.isNaN(p) || p < 0)
        row.unitPrice = 'Unit price cannot be negative.';
      const d = parseNum(item.discountValue);
      if (d === null) row.discountValue = 'Discount is required.';
      else if (Number.isNaN(d) || d < 0)
        row.discountValue = 'Discount cannot be negative.';
      else if (item.discountType === 'percentage' && d > 100)
        row.discountValue = 'Percentage discount cannot exceed 100%.';
      const t = parseNum(item.taxRate);
      if (t === null) row.taxRate = 'Tax rate is required.';
      else if (Number.isNaN(t) || t < 0 || t > 100)
        row.taxRate = 'Tax rate must be 0–100%.';
      if (Object.keys(row).length) items[item.id] = row;
    }
    if (Object.keys(items).length) errors.items = items;
  }

  if (input.showPriceCompare) {
    for (const [key, label] of [
      ['storeAPrice', 'Store A price'],
      ['storeAQty', 'Store A quantity'],
      ['storeBPrice', 'Store B price'],
      ['storeBQty', 'Store B quantity'],
    ] as const) {
      const n = parseNum(input[key]);
      if (n === null) errors[key] = `${label} is required.`;
      else if (Number.isNaN(n) || n <= 0)
        errors[key] = `${label} must be positive.`;
    }
  }

  if (input.showMealBudget) {
    const m = parseNum(input.mealsPerDay);
    if (m === null) errors.mealsPerDay = 'Meals per day are required.';
    else if (Number.isNaN(m) || m <= 0)
      errors.mealsPerDay = 'Meals per day must be positive.';
    const d = parseNum(input.mealDaysPerMonth);
    if (d === null) errors.mealDaysPerMonth = 'Days per month are required.';
    else if (Number.isNaN(d) || d <= 0 || d > 31)
      errors.mealDaysPerMonth = 'Days per month must be 1–31.';
  }

  if (input.showSavings) {
    const t = parseNum(input.targetSpending);
    if (t === null) errors.targetSpending = 'Target spending is required.';
    else if (Number.isNaN(t) || t < 0)
      errors.targetSpending = 'Target spending cannot be negative.';
    if (!input.spendingAmount.trim())
      errors.spendingAmount =
        'Current spending is required for savings comparison.';
  }

  return errors;
}

export function hasGroceryErrors(errors: GroceryFieldErrors): boolean {
  if (errors.form) return true;
  if (errors.items && Object.keys(errors.items).length) return true;
  const keys: (keyof GroceryFieldErrors)[] = [
    'adults',
    'children',
    'spendingAmount',
    'monthlyIncome',
    'budgetPercentage',
    'shoppingBudget',
    'storeAPrice',
    'storeAQty',
    'storeBPrice',
    'storeBQty',
    'mealsPerDay',
    'mealDaysPerMonth',
    'targetSpending',
  ];
  return keys.some((k) => !!errors[k]);
}

export function evaluateGrocery(input: GroceryInput): {
  errors: GroceryFieldErrors;
  result: GroceryResult | null;
} {
  const errors = validateGroceryInputs(input);
  if (hasGroceryErrors(errors)) {
    return { errors, result: null };
  }
  const result = calculateGrocery(input);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
  return { errors, result };
}
