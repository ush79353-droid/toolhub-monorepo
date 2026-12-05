/**
 * Cost of Having a Baby — categorized one-time expense planner.
 * Child-count is planning context only (does not multiply expenses).
 */

import {
  DEFAULT_CURRENCY,
  type SupportedCurrency,
} from '@/tools/shared/currency';

export type ChildrenCount = 1 | 2 | 3;
export type ExpenseCategoryId =
  | 'nursery'
  | 'feeding'
  | 'bath'
  | 'transportation'
  | 'other';

export const MODEL_NOTE =
  'Totals sum the expense amounts you enter after converting each line into the display currency (ADR-021 rates). Child count does not multiply costs. Recurring costs (diapers, formula, childcare) are not auto-included.';

export const DISCLAIMER =
  'Educational budgeting helper only—not financial, medical, or product-safety advice. Prices vary by region and retailer; verify current product and safety guidance yourself.';

export const CHILDREN_OPTIONS: readonly {
  value: ChildrenCount;
  label: string;
}[] = [
  { value: 1, label: 'one child' },
  { value: 2, label: 'twins' },
  { value: 3, label: 'triplets' },
];

export interface ExpenseFieldDef {
  id: string;
  label: string;
}

export interface ExpenseCategoryDef {
  id: ExpenseCategoryId;
  title: string;
  icon: string;
  fields: readonly ExpenseFieldDef[];
}

export const EXPENSE_CATEGORIES: readonly ExpenseCategoryDef[] = [
  {
    id: 'nursery',
    title: 'Nursery',
    icon: '🛏️',
    fields: [
      { id: 'cot-mattress', label: 'Cot/bed mattress' },
      { id: 'co-sleeper', label: 'Co-sleeper' },
      { id: 'bedding', label: 'Baby bedding and blankets' },
      { id: 'changing-table', label: 'Changing table' },
      { id: 'monitor', label: 'Baby monitor' },
    ],
  },
  {
    id: 'feeding',
    title: 'Feeding',
    icon: '🍼',
    fields: [
      { id: 'nursing-bras', label: 'Nursing bras' },
      { id: 'nursing-pillow', label: 'Nursing pillow' },
      { id: 'milk-feeding-equipment', label: 'Milk and feeding equipment' },
    ],
  },
  {
    id: 'bath',
    title: 'Bath',
    icon: '🛁',
    fields: [
      { id: 'bathtub', label: 'Bathtub' },
      { id: 'washcloths', label: 'Washcloths' },
      { id: 'hooded-towel', label: 'Baby towel with hood' },
      { id: 'bath-accessories', label: 'Bath and care accessories' },
      { id: 'nail-clippers', label: 'Baby nail clippers' },
    ],
  },
  {
    id: 'transportation',
    title: 'Transportation',
    icon: '🚗',
    fields: [
      { id: 'car-seats', label: 'Infant car seats' },
      { id: 'stroller', label: 'Stroller' },
      { id: 'carrier', label: 'Sling/baby carrier' },
      { id: 'diaper-bag', label: 'Diaper bag' },
    ],
  },
  {
    id: 'other',
    title: 'Other',
    icon: '📦',
    fields: [
      { id: 'pacifier', label: 'Pacifier' },
      { id: 'anything-else', label: 'Anything else' },
    ],
  },
];

export interface ExpenseLineInput {
  amount: string;
  currency: SupportedCurrency;
}

export type ExpenseMap = Record<string, ExpenseLineInput>;

export interface BabyCostInput {
  childrenCount: ChildrenCount;
  showPriceRange: boolean;
  displayCurrency: SupportedCurrency;
  /** Category accordion open state */
  open: Record<ExpenseCategoryId, boolean>;
  expenses: ExpenseMap;
}

export interface CategoryBreakdown {
  id: ExpenseCategoryId;
  title: string;
  total: number;
  percent: number;
}

export interface BabyCostResult {
  childrenCount: ChildrenCount;
  displayCurrency: SupportedCurrency;
  nurseryTotal: number;
  feedingTotal: number;
  bathTotal: number;
  transportationTotal: number;
  otherTotal: number;
  grandTotal: number;
  breakdown: CategoryBreakdown[];
  conversionWarning: string | null;
  modelNote: string;
  disclaimer: string;
}

export type BabyCostFieldErrors = {
  form?: string;
  [expenseId: string]: string | undefined;
};

function emptyExpenses(): ExpenseMap {
  const map: ExpenseMap = {};
  for (const cat of EXPENSE_CATEGORIES) {
    for (const f of cat.fields) {
      map[f.id] = { amount: '0', currency: DEFAULT_CURRENCY };
    }
  }
  return map;
}

export function createEmptyInput(): BabyCostInput {
  return {
    childrenCount: 1,
    showPriceRange: false,
    displayCurrency: DEFAULT_CURRENCY,
    open: {
      nursery: true,
      feeding: false,
      bath: false,
      transportation: false,
      other: false,
    },
    expenses: emptyExpenses(),
  };
}

export function createBlankInput(): BabyCostInput {
  const expenses = emptyExpenses();
  for (const id of Object.keys(expenses)) {
    expenses[id] = { amount: '', currency: DEFAULT_CURRENCY };
  }
  return {
    ...createEmptyInput(),
    expenses,
  };
}
