/**
 * Back to School Calculator — shopping budget planner.
 * Single display currency (denomination only; no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type ExpenseCategory =
  | 'clothing'
  | 'electronics'
  | 'shoes'
  | 'supplies'
  | 'miscellaneous';

export type CostFrequency = 'one-time' | 'weekly' | 'monthly';

export type SectionId =
  | 'budget'
  | 'clothing'
  | 'electronics'
  | 'shoes'
  | 'supplies'
  | 'miscellaneous'
  | 'checklist';

export const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  clothing: 'Clothing and Accessories',
  electronics: 'Electronics',
  shoes: 'Shoes',
  supplies: 'Supplies',
  miscellaneous: 'Miscellaneous',
};

export const CATEGORIES: readonly ExpenseCategory[] = [
  'clothing',
  'electronics',
  'shoes',
  'supplies',
  'miscellaneous',
] as const;

export interface SchoolExpenseItem {
  id: string;
  name: string;
  category: ExpenseCategory;
  quantity: string;
  unitPrice: string;
  discountPercent: string;
  /** Optional fixed money off after percent discount; clamped so subtotal ≥ 0. */
  fixedDiscount: string;
  purchased: boolean;
  /** Recurring only meaningful for misc; others default one-time. */
  frequency: CostFrequency;
  /** Weeks or months when frequency is weekly/monthly. */
  periods: string;
}

export interface BackToSchoolInput {
  plannedBudget: string;
  currency: SupportedCurrency;
  numberOfStudents: string;
  currentSavings: string;
  schoolStartDate: string;
  items: SchoolExpenseItem[];
  openSections: Record<SectionId, boolean>;
}

export type BudgetStatus = 'under' | 'balanced' | 'over';

export interface ItemResult {
  id: string;
  name: string;
  category: ExpenseCategory;
  quantity: number;
  unitPrice: number;
  discountPercent: number;
  fixedDiscount: number;
  frequency: CostFrequency;
  periods: number;
  /** Gross Q×P before discounts (one period). */
  originalPeriodCost: number;
  /** Net after discounts for one period. */
  netPeriodCost: number;
  /** Multiplied by periods for recurring; else equals netPeriodCost. */
  seasonCost: number;
  discountSavings: number;
  purchased: boolean;
}

export interface BackToSchoolResult {
  currency: SupportedCurrency;
  plannedBudget: number;
  numberOfStudents: number;
  currentSavings: number;
  schoolStartDate: string | null;
  weeksUntilSchool: number | null;
  itemResults: ItemResult[];
  categoryTotals: Record<ExpenseCategory, number>;
  categoryPercents: Record<ExpenseCategory, number | null>;
  totalCost: number;
  remainingBudget: number;
  overBudgetAmount: number;
  utilizationPercent: number | null;
  costPerStudent: number;
  discountSavings: number;
  savingsRequired: number;
  weeklySavingsTarget: number | null;
  budgetStatus: BudgetStatus;
  statusMessage: string;
  highestCategory: ExpenseCategory | null;
  purchasedCount: number;
  remainingCount: number;
  purchasedSpending: number;
  remainingShoppingCost: number;
  warnings: string[];
}

export type BackToSchoolFieldErrors = {
  plannedBudget?: string;
  numberOfStudents?: string;
  currentSavings?: string;
  schoolStartDate?: string;
  items?: string;
  form?: string;
};

let idSeq = 0;
export function nextItemId(prefix = 'item'): string {
  idSeq += 1;
  return `${prefix}-${Date.now().toString(36)}-${idSeq}`;
}

export function createExpenseItem(
  partial: Partial<SchoolExpenseItem> & {
    name: string;
    category: ExpenseCategory;
  },
): SchoolExpenseItem {
  return {
    id: partial.id ?? nextItemId(partial.category),
    name: partial.name,
    category: partial.category,
    quantity: partial.quantity ?? '1',
    unitPrice: partial.unitPrice ?? '0',
    discountPercent: partial.discountPercent ?? '0',
    fixedDiscount: partial.fixedDiscount ?? '0',
    purchased: partial.purchased ?? false,
    frequency: partial.frequency ?? 'one-time',
    periods: partial.periods ?? '1',
  };
}

/** Worked example: PKR 50,000 · 2 students · categories sum to 45,000. */
export function createEmptyInput(): BackToSchoolInput {
  return {
    plannedBudget: '50000',
    currency: 'PKR',
    numberOfStudents: '2',
    currentSavings: '15000',
    schoolStartDate: '',
    items: [
      createExpenseItem({
        name: 'School uniforms',
        category: 'clothing',
        quantity: '2',
        unitPrice: '5000',
      }),
      createExpenseItem({
        name: 'Shirts',
        category: 'clothing',
        quantity: '5',
        unitPrice: '1000',
      }),
      createExpenseItem({
        name: 'Scientific calculator',
        category: 'electronics',
        quantity: '1',
        unitPrice: '2000',
      }),
      createExpenseItem({
        name: 'Headphones',
        category: 'electronics',
        quantity: '1',
        unitPrice: '6000',
      }),
      createExpenseItem({
        name: 'School shoes',
        category: 'shoes',
        quantity: '2',
        unitPrice: '2500',
      }),
      createExpenseItem({
        name: 'Sports shoes',
        category: 'shoes',
        quantity: '1',
        unitPrice: '2000',
      }),
      createExpenseItem({
        name: 'Notebooks',
        category: 'supplies',
        quantity: '10',
        unitPrice: '200',
      }),
      createExpenseItem({
        name: 'Textbooks',
        category: 'supplies',
        quantity: '4',
        unitPrice: '2000',
      }),
      createExpenseItem({
        name: 'School transportation',
        category: 'miscellaneous',
        quantity: '1',
        unitPrice: '5000',
      }),
    ],
    openSections: {
      budget: true,
      clothing: true,
      electronics: false,
      shoes: false,
      supplies: false,
      miscellaneous: false,
      checklist: false,
    },
  };
}

export function createBlankInput(): BackToSchoolInput {
  const base = createEmptyInput();
  return {
    ...base,
    plannedBudget: '',
    numberOfStudents: '1',
    currentSavings: '',
    schoolStartDate: '',
    items: [
      createExpenseItem({
        name: 'School uniforms',
        category: 'clothing',
        quantity: '1',
        unitPrice: '',
      }),
    ],
  };
}
