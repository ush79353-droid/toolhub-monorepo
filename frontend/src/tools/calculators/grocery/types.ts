/**
 * Grocery Calculator — budget planner + shopping list costs.
 * Currency is denomination-only (no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type GroceryMode = 'budget' | 'shopping';

export type HouseholdType = 'individual' | 'couple' | 'family';

export type GroceryPeriod =
  | 'daily'
  | 'weekly'
  | 'biweekly'
  | 'monthly'
  | 'yearly';

export type DiscountType = 'percentage' | 'fixed';

export type GroceryCategory =
  | 'fruits'
  | 'vegetables'
  | 'dairy'
  | 'meat'
  | 'seafood'
  | 'grains'
  | 'bakery'
  | 'eggs'
  | 'snacks'
  | 'beverages'
  | 'frozen'
  | 'canned'
  | 'cooking'
  | 'household'
  | 'other';

export type MeasureUnit =
  | 'piece'
  | 'pack'
  | 'dozen'
  | 'g'
  | 'kg'
  | 'oz'
  | 'lb'
  | 'ml'
  | 'l';

export const DAYS_PER_YEAR = 365.2425;
export const WEEKS_PER_YEAR = 52.1775;
export const BIWEEKS_PER_YEAR = WEEKS_PER_YEAR / 2;
export const MAX_ITEMS = 40;

export const HOUSEHOLD_TYPE_LABELS: Record<HouseholdType, string> = {
  individual: 'Individual',
  couple: 'Couple',
  family: 'Family',
};

export const PERIOD_LABELS: Record<GroceryPeriod, string> = {
  daily: 'Daily',
  weekly: 'Weekly',
  biweekly: 'Biweekly',
  monthly: 'Monthly',
  yearly: 'Yearly',
};

export const CATEGORY_LABELS: Record<GroceryCategory, string> = {
  fruits: 'Fruits',
  vegetables: 'Vegetables',
  dairy: 'Dairy',
  meat: 'Meat & Poultry',
  seafood: 'Seafood',
  grains: 'Grains & Rice',
  bakery: 'Bread & Bakery',
  eggs: 'Eggs',
  snacks: 'Snacks',
  beverages: 'Beverages',
  frozen: 'Frozen Foods',
  canned: 'Canned Foods',
  cooking: 'Cooking Essentials',
  household: 'Household Supplies',
  other: 'Other',
};

export const UNIT_LABELS: Record<MeasureUnit, string> = {
  piece: 'Piece',
  pack: 'Pack',
  dozen: 'Dozen',
  g: 'Gram',
  kg: 'Kilogram',
  oz: 'Ounce',
  lb: 'Pound',
  ml: 'Milliliter',
  l: 'Liter',
};

export interface GroceryItemInput {
  id: string;
  name: string;
  category: GroceryCategory;
  quantity: string;
  unit: MeasureUnit;
  unitPrice: string;
  discountType: DiscountType;
  discountValue: string;
  taxRate: string;
  notes: string;
}

export interface GroceryInput {
  mode: GroceryMode;
  currency: SupportedCurrency;
  householdType: HouseholdType;
  adults: string;
  children: string;
  spendingAmount: string;
  spendingPeriod: GroceryPeriod;
  monthlyIncome: string;
  budgetPercentage: string;
  shoppingBudget: string;
  items: GroceryItemInput[];
  showPriceCompare: boolean;
  storeAName: string;
  storeAPrice: string;
  storeAQty: string;
  storeBName: string;
  storeBPrice: string;
  storeBQty: string;
  showMealBudget: boolean;
  mealsPerDay: string;
  mealDaysPerMonth: string;
  showSavings: boolean;
  targetSpending: string;
  savingsPeriod: GroceryPeriod;
}

export interface GroceryBudgetResult {
  householdSize: number;
  adults: number;
  children: number;
  monthlySpending: number | null;
  yearlySpending: number | null;
  dailySpending: number | null;
  weeklySpending: number | null;
  spendingPerPerson: number | null;
  monthlyBudgetTarget: number | null;
  spendingPercentageOfIncome: number | null;
  budgetDifference: number | null;
  budgetDifferencePercent: number | null;
  overBudget: boolean;
  potentialAnnualSavings: number | null;
  mealCost: number | null;
  periodSavings: number | null;
  monthlySavingsFromTarget: number | null;
  yearlySavingsFromTarget: number | null;
  savingsPercent: number | null;
}

export interface GroceryItemResult {
  id: string;
  name: string;
  category: GroceryCategory;
  quantity: number;
  unit: MeasureUnit;
  subtotal: number;
  discountAmount: number;
  taxableAmount: number;
  taxAmount: number;
  total: number;
}

export interface PriceCompareResult {
  unitA: number;
  unitB: number;
  cheaper: 'A' | 'B' | 'equal';
  differencePerUnit: number;
  percentSavings: number | null;
  message: string;
}

export interface GroceryShoppingResult {
  items: GroceryItemResult[];
  itemCount: number;
  totalQuantity: number;
  subtotal: number;
  totalDiscount: number;
  totalTax: number;
  grandTotal: number;
  remainingBudget: number | null;
  overBudgetAmount: number | null;
  categoryTotals: Partial<Record<GroceryCategory, number>>;
  chartPoints: { label: string; value: number }[];
}

export interface GroceryResult {
  currency: SupportedCurrency;
  mode: GroceryMode;
  budget: GroceryBudgetResult | null;
  shopping: GroceryShoppingResult | null;
  priceCompare: PriceCompareResult | null;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type GroceryFieldErrors = {
  form?: string;
  adults?: string;
  children?: string;
  spendingAmount?: string;
  monthlyIncome?: string;
  budgetPercentage?: string;
  shoppingBudget?: string;
  storeAPrice?: string;
  storeAQty?: string;
  storeBPrice?: string;
  storeBQty?: string;
  mealsPerDay?: string;
  mealDaysPerMonth?: string;
  targetSpending?: string;
  items?: Record<
    string,
    Partial<
      Record<
        'name' | 'quantity' | 'unitPrice' | 'discountValue' | 'taxRate',
        string
      >
    >
  >;
};

let itemSeq = 0;

export function createGroceryItem(
  partial?: Partial<GroceryItemInput>,
): GroceryItemInput {
  itemSeq += 1;
  return {
    id: `groc-${Date.now()}-${itemSeq}`,
    name: `Item ${itemSeq}`,
    category: 'other',
    quantity: '1',
    unit: 'piece',
    unitPrice: '0',
    discountType: 'percentage',
    discountValue: '0',
    taxRate: '0',
    notes: '',
    ...partial,
  };
}

export function createEmptyInput(): GroceryInput {
  itemSeq = 0;
  return {
    mode: 'budget',
    currency: DEFAULT_CURRENCY,
    householdType: 'individual',
    adults: '1',
    children: '0',
    spendingAmount: '',
    spendingPeriod: 'monthly',
    monthlyIncome: '',
    budgetPercentage: '15',
    shoppingBudget: '',
    items: [
      createGroceryItem({
        name: 'Milk',
        category: 'dairy',
        quantity: '2',
        unit: 'l',
        unitPrice: '150',
      }),
    ],
    showPriceCompare: false,
    storeAName: 'Store A',
    storeAPrice: '',
    storeAQty: '',
    storeBName: 'Store B',
    storeBPrice: '',
    storeBQty: '',
    showMealBudget: false,
    mealsPerDay: '3',
    mealDaysPerMonth: '30',
    showSavings: false,
    targetSpending: '',
    savingsPeriod: 'monthly',
  };
}

export function createBlankInput(): GroceryInput {
  return {
    ...createEmptyInput(),
    adults: '',
    children: '',
    spendingAmount: '',
    monthlyIncome: '',
    budgetPercentage: '',
    shoppingBudget: '',
    items: [],
    storeAPrice: '',
    storeAQty: '',
    storeBPrice: '',
    storeBQty: '',
    mealsPerDay: '',
    mealDaysPerMonth: '',
    targetSpending: '',
  };
}
