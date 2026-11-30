/**
 * Beach Price Index — custom six-item beach-day expense basket (not an official COLI).
 * Currency is denomination-only (No FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type BeachCategory =
  | 'sunscreen'
  | 'water'
  | 'beer'
  | 'iceCream'
  | 'lunch'
  | 'facilityFee';

export const BEACH_CATEGORIES: readonly {
  key: BeachCategory;
  label: string;
}[] = [
  { key: 'sunscreen', label: 'Sunscreen' },
  { key: 'water', label: 'Water' },
  { key: 'beer', label: 'Beer' },
  { key: 'iceCream', label: 'Ice cream' },
  { key: 'lunch', label: 'Lunch' },
  { key: 'facilityFee', label: 'Facility fee' },
] as const;

export const MODEL_NOTE =
  'Beach Price Index is a custom six-item expense basket (sunscreen, water, beer, ice cream, lunch, facility fee)—not an official cost-of-living index. Primary BPI is one basket total with no traveler/day multipliers. Vacation estimates use separate item quantities. Currency labels amounts only (No FX conversion).';

export interface BeachPrices {
  sunscreen: number;
  water: number;
  beer: number;
  iceCream: number;
  lunch: number;
  facilityFee: number;
}

export interface BeachPriceIndexInput {
  currency: SupportedCurrency;
  sunscreen: string;
  water: string;
  beer: string;
  iceCream: string;
  lunch: string;
  facilityFee: string;
  compareOpen: boolean;
  destAName: string;
  destBName: string;
  aSunscreen: string;
  aWater: string;
  aBeer: string;
  aIceCream: string;
  aLunch: string;
  aFacilityFee: string;
  bSunscreen: string;
  bWater: string;
  bBeer: string;
  bIceCream: string;
  bLunch: string;
  bFacilityFee: string;
  vacationOpen: boolean;
  qtySunscreen: string;
  qtyWater: string;
  qtyBeer: string;
  qtyIceCream: string;
  qtyLunch: string;
  qtyFacilityFee: string;
  travelers: string;
  beachDays: string;
  additionalDaily: string;
  budgetOpen: boolean;
  totalBudget: string;
}

export interface BreakdownRow {
  category: BeachCategory;
  label: string;
  amount: number;
  percentage: number | null;
}

export interface BeachPriceIndexResult {
  currency: SupportedCurrency;
  complete: boolean;
  filledCount: number;
  total: number;
  breakdown: BreakdownRow[];
  largestCategory: BeachCategory | null;
  compare: {
    aName: string;
    bName: string;
    aTotal: number | null;
    bTotal: number | null;
    aComplete: boolean;
    bComplete: boolean;
    difference: number | null;
    percentDifference: number | null;
    cheaper: 'A' | 'B' | 'tie' | null;
  } | null;
  vacation: {
    enabled: boolean;
    itemTotals: BreakdownRow[];
    tripSubtotal: number;
    additionalTotal: number;
    vacationTotal: number;
    travelers: number;
    beachDays: number;
  } | null;
  budget: {
    enabled: boolean;
    totalBudget: number;
    estimatedExpenses: number;
    remaining: number;
    utilizationPercent: number | null;
    dailyBudget: number | null;
  } | null;
  explanation: string;
  modelNote: string;
}

export type BeachPriceIndexFieldErrors = {
  form?: string;
  sunscreen?: string;
  water?: string;
  beer?: string;
  iceCream?: string;
  lunch?: string;
  facilityFee?: string;
  aSunscreen?: string;
  aWater?: string;
  aBeer?: string;
  aIceCream?: string;
  aLunch?: string;
  aFacilityFee?: string;
  bSunscreen?: string;
  bWater?: string;
  bBeer?: string;
  bIceCream?: string;
  bLunch?: string;
  bFacilityFee?: string;
  qtySunscreen?: string;
  qtyWater?: string;
  qtyBeer?: string;
  qtyIceCream?: string;
  qtyLunch?: string;
  qtyFacilityFee?: string;
  travelers?: string;
  beachDays?: string;
  additionalDaily?: string;
  totalBudget?: string;
};

const SAMPLE = {
  sunscreen: '12',
  water: '2.50',
  beer: '5',
  iceCream: '4',
  lunch: '18',
  facilityFee: '8',
};

export function createEmptyInput(): BeachPriceIndexInput {
  return {
    currency: 'USD',
    ...SAMPLE,
    compareOpen: false,
    destAName: 'Beach A',
    destBName: 'Beach B',
    aSunscreen: SAMPLE.sunscreen,
    aWater: SAMPLE.water,
    aBeer: SAMPLE.beer,
    aIceCream: SAMPLE.iceCream,
    aLunch: SAMPLE.lunch,
    aFacilityFee: SAMPLE.facilityFee,
    bSunscreen: '15',
    bWater: '3',
    bBeer: '6',
    bIceCream: '5',
    bLunch: '22',
    bFacilityFee: '14',
    vacationOpen: false,
    qtySunscreen: '1',
    qtyWater: '12',
    qtyBeer: '6',
    qtyIceCream: '4',
    qtyLunch: '6',
    qtyFacilityFee: '6',
    travelers: '2',
    beachDays: '3',
    additionalDaily: '0',
    budgetOpen: false,
    totalBudget: '500',
  };
}

export function createBlankInput(): BeachPriceIndexInput {
  return {
    ...createEmptyInput(),
    sunscreen: '',
    water: '',
    beer: '',
    iceCream: '',
    lunch: '',
    facilityFee: '',
    aSunscreen: '',
    aWater: '',
    aBeer: '',
    aIceCream: '',
    aLunch: '',
    aFacilityFee: '',
    bSunscreen: '',
    bWater: '',
    bBeer: '',
    bIceCream: '',
    bLunch: '',
    bFacilityFee: '',
    qtySunscreen: '',
    qtyWater: '',
    qtyBeer: '',
    qtyIceCream: '',
    qtyLunch: '',
    qtyFacilityFee: '',
    travelers: '',
    beachDays: '',
    additionalDaily: '',
    totalBudget: '',
  };
}

export type ExamplePreset = {
  id: string;
  label: string;
  patch: Partial<BeachPriceIndexInput>;
};

export const EXAMPLE_PRESETS: readonly ExamplePreset[] = [
  {
    id: 'ex1',
    label: 'Sample $49.50 basket',
    patch: { ...SAMPLE },
  },
  {
    id: 'ex2',
    label: 'Compare A vs B',
    patch: {
      ...SAMPLE,
      compareOpen: true,
    },
  },
  {
    id: 'ex3',
    label: '2 travelers × 3 days',
    patch: {
      ...SAMPLE,
      vacationOpen: true,
      budgetOpen: true,
      travelers: '2',
      beachDays: '3',
      totalBudget: '500',
    },
  },
];
