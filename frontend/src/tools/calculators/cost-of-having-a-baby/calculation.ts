import {
  convertCurrency,
  roundMoneyAmount,
} from '@/tools/shared/convert-currency';
import { formatCurrencyValue } from '@/tools/shared/currency';
import {
  DISCLAIMER,
  EXPENSE_CATEGORIES,
  MODEL_NOTE,
  type BabyCostResult,
  type CategoryBreakdown,
  type ExpenseCategoryId,
  type ExpenseMap,
} from './types';

export function parseExpenseAmount(raw: string): number | null {
  const t = raw.trim();
  if (!t) return 0;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function normalizeLineToCurrency(args: {
  amount: number;
  from: string;
  to: string;
  rates: Record<string, number>;
}): { ok: true; amount: number } | { ok: false; reason: string } {
  if (args.amount === 0) return { ok: true, amount: 0 };
  const converted = convertCurrency({
    amount: args.amount,
    from: args.from,
    to: args.to,
    rates: args.rates,
  });
  if (!converted.ok) {
    return { ok: false, reason: converted.reason };
  }
  const rounded = roundMoneyAmount(converted.amount, args.to);
  if (rounded == null) return { ok: false, reason: 'NON_FINITE_RESULT' };
  return { ok: true, amount: rounded };
}

export function sumCategory(
  categoryId: ExpenseCategoryId,
  expenses: ExpenseMap,
  displayCurrency: string,
  rates: Record<string, number>
): { total: number; error: string | null } {
  const cat = EXPENSE_CATEGORIES.find((c) => c.id === categoryId);
  if (!cat) return { total: 0, error: 'Unknown category' };
  let total = 0;
  for (const field of cat.fields) {
    const line = expenses[field.id];
    if (!line) continue;
    const parsed = parseExpenseAmount(line.amount);
    if (parsed == null) {
      return { total: 0, error: `Invalid amount for ${field.label}` };
    }
    if (parsed < 0) {
      return { total: 0, error: `Negative amount for ${field.label}` };
    }
    const norm = normalizeLineToCurrency({
      amount: parsed,
      from: line.currency,
      to: displayCurrency,
      rates,
    });
    if (!norm.ok) {
      return {
        total: 0,
        error: `Cannot convert ${field.label} (${line.currency}→${displayCurrency}): ${norm.reason}`,
      };
    }
    total += norm.amount;
  }
  const rounded = roundMoneyAmount(total, displayCurrency);
  return { total: rounded ?? total, error: null };
}

export function calculateBabyCost(args: {
  childrenCount: 1 | 2 | 3;
  expenses: ExpenseMap;
  displayCurrency: string;
  rates: Record<string, number>;
  ratesAvailable: boolean;
}): { result: BabyCostResult | null; error: string | null } {
  // Child count is planning context only — never multiply expenses.
  void args.childrenCount;

  if (!args.ratesAvailable) {
    for (const line of Object.values(args.expenses)) {
      const parsed = parseExpenseAmount(line.amount);
      if (parsed == null || parsed === 0) continue;
      if (line.currency !== args.displayCurrency) {
        return {
          result: null,
          error:
            'Currency rates unavailable. Use the same currency for every expense and the display currency, or try again when rates load.',
        };
      }
    }
  }

  const rates =
    args.ratesAvailable && Object.keys(args.rates).length > 0
      ? args.rates
      : { [args.displayCurrency]: 1 };

  const nursery = sumCategory('nursery', args.expenses, args.displayCurrency, rates);
  const feeding = sumCategory('feeding', args.expenses, args.displayCurrency, rates);
  const bath = sumCategory('bath', args.expenses, args.displayCurrency, rates);
  const transportation = sumCategory(
    'transportation',
    args.expenses,
    args.displayCurrency,
    rates
  );
  const other = sumCategory('other', args.expenses, args.displayCurrency, rates);

  for (const part of [nursery, feeding, bath, transportation, other]) {
    if (part.error) return { result: null, error: part.error };
  }

  const grand =
    nursery.total +
    feeding.total +
    bath.total +
    transportation.total +
    other.total;
  const grandRounded =
    roundMoneyAmount(grand, args.displayCurrency) ?? grand;

  const raw: { id: ExpenseCategoryId; title: string; total: number }[] = [
    { id: 'nursery', title: 'Nursery', total: nursery.total },
    { id: 'feeding', title: 'Feeding', total: feeding.total },
    { id: 'bath', title: 'Bath', total: bath.total },
    { id: 'transportation', title: 'Transportation', total: transportation.total },
    { id: 'other', title: 'Other', total: other.total },
  ];

  const breakdown: CategoryBreakdown[] = raw.map((row) => ({
    ...row,
    percent:
      grandRounded > 0
        ? Math.round((row.total / grandRounded) * 1000) / 10
        : 0,
  }));

  return {
    error: null,
    result: {
      childrenCount: args.childrenCount,
      displayCurrency: args.displayCurrency as BabyCostResult['displayCurrency'],
      nurseryTotal: nursery.total,
      feedingTotal: feeding.total,
      bathTotal: bath.total,
      transportationTotal: transportation.total,
      otherTotal: other.total,
      grandTotal: grandRounded,
      breakdown,
      conversionWarning: args.ratesAvailable
        ? null
        : 'Using denomination-only totals (exchange rates unavailable).',
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    },
  };
}

export function formatMoney(
  amount: number,
  currency: string
): string {
  return formatCurrencyValue(
    amount,
    currency as import('@/tools/shared/currency').SupportedCurrency
  );
}

export function formatResultSummary(
  result: BabyCostResult,
  pageUrl: string
): string {
  const c = result.displayCurrency;
  return [
    'Cost of Having a Baby Calculator — Omega Calculators',
    '',
    `Planning for: ${result.childrenCount === 1 ? 'one child' : result.childrenCount === 2 ? 'twins' : 'triplets'} (does not multiply costs)`,
    `Display currency: ${c}`,
    `Nursery: ${formatMoney(result.nurseryTotal, c)}`,
    `Feeding: ${formatMoney(result.feedingTotal, c)}`,
    `Bath: ${formatMoney(result.bathTotal, c)}`,
    `Transportation: ${formatMoney(result.transportationTotal, c)}`,
    `Other: ${formatMoney(result.otherTotal, c)}`,
    `Grand total: ${formatMoney(result.grandTotal, c)}`,
    result.conversionWarning ?? '',
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ]
    .filter((line) => line !== '')
    .join('\n');
}

/** Convert a typed amount when the user changes a line's currency. */
export function convertTypedAmount(args: {
  amountRaw: string;
  from: string;
  to: string;
  rates: Record<string, number>;
}): string | null {
  const parsed = parseExpenseAmount(args.amountRaw);
  if (parsed == null) return null;
  if (parsed === 0) return '0';
  const norm = normalizeLineToCurrency({
    amount: parsed,
    from: args.from,
    to: args.to,
    rates: args.rates,
  });
  if (!norm.ok) return null;
  return String(norm.amount);
}
