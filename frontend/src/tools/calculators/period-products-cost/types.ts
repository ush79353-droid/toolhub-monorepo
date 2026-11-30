/**
 * Period Products Cost Calculator — budgeting only (not medical advice).
 * Currency is denomination-only (no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type ProductKind =
  | 'tampons'
  | 'pads'
  | 'menstrual-cup'
  | 'reusable-pads'
  | 'period-underwear'
  | 'menstrual-disc'
  | 'custom';

export type ProductCategory = 'disposable' | 'reusable';

export type HorizonPreset = '1' | '5' | '10' | '20' | '30' | '40' | 'custom';

export const DAYS_PER_AVG_YEAR = 365.2425;

export const PRODUCT_LABELS: Record<ProductKind, string> = {
  tampons: 'Tampons',
  pads: 'Pads',
  'menstrual-cup': 'Menstrual Cup',
  'reusable-pads': 'Reusable Pads',
  'period-underwear': 'Period Underwear',
  'menstrual-disc': 'Menstrual Disc',
  custom: 'Custom Product',
};

export const PRODUCT_CATEGORY: Record<ProductKind, ProductCategory> = {
  tampons: 'disposable',
  pads: 'disposable',
  'menstrual-cup': 'reusable',
  'reusable-pads': 'reusable',
  'period-underwear': 'reusable',
  'menstrual-disc': 'reusable',
  custom: 'disposable',
};

/** Illustrative defaults only — not market claims. */
export const PRODUCT_DEFAULTS: Record<
  Exclude<ProductKind, 'custom'>,
  {
    unitsPerPeriod: string;
    unitsPerPackage: string;
    packagePrice: string;
    quantity: string;
    unitPrice: string;
    lifespanYears: string;
    maintenanceAnnual: string;
  }
> = {
  tampons: {
    unitsPerPeriod: '15',
    unitsPerPackage: '20',
    packagePrice: '8',
    quantity: '1',
    unitPrice: '0',
    lifespanYears: '1',
    maintenanceAnnual: '0',
  },
  pads: {
    unitsPerPeriod: '16',
    unitsPerPackage: '24',
    packagePrice: '7',
    quantity: '1',
    unitPrice: '0',
    lifespanYears: '1',
    maintenanceAnnual: '0',
  },
  'menstrual-cup': {
    unitsPerPeriod: '0',
    unitsPerPackage: '1',
    packagePrice: '0',
    quantity: '1',
    unitPrice: '25',
    lifespanYears: '5',
    maintenanceAnnual: '5',
  },
  'reusable-pads': {
    unitsPerPeriod: '0',
    unitsPerPackage: '1',
    packagePrice: '0',
    quantity: '6',
    unitPrice: '8',
    lifespanYears: '3',
    maintenanceAnnual: '2',
  },
  'period-underwear': {
    unitsPerPeriod: '0',
    unitsPerPackage: '1',
    packagePrice: '0',
    quantity: '5',
    unitPrice: '20',
    lifespanYears: '2',
    maintenanceAnnual: '3',
  },
  'menstrual-disc': {
    unitsPerPeriod: '0',
    unitsPerPackage: '1',
    packagePrice: '0',
    quantity: '1',
    unitPrice: '30',
    lifespanYears: '1',
    maintenanceAnnual: '5',
  },
};

export interface PeriodProductSideInput {
  product: ProductKind;
  customName: string;
  customCategory: ProductCategory;
  // disposable
  unitsPerPeriod: string;
  unitsPerPackage: string;
  packagePrice: string;
  extraUnitsPerPeriod: string;
  wastePercent: string;
  // reusable
  quantity: string;
  unitPrice: string;
  lifespanYears: string;
  maintenanceAnnual: string;
}

export interface PeriodProductsCostInput {
  currency: SupportedCurrency;
  cycleLengthDays: string;
  periodDurationDays: string;
  horizonPreset: HorizonPreset;
  customYears: string;
  showInflation: boolean;
  inflationRatePercent: string;
  showTax: boolean;
  taxPercent: string;
  showDiscount: boolean;
  discountPercent: string;
  emergencyAnnual: string;
  showBackup: boolean;
  backupUnitsPerPeriod: string;
  backupUnitCost: string;
  showComparison: boolean;
  primary: PeriodProductSideInput;
  secondary: PeriodProductSideInput;
}

export interface ProductCostBreakdown {
  label: string;
  category: ProductCategory;
  unitCost: number | null;
  costPerPeriod: number;
  periodsPerYear: number;
  monthlyCost: number;
  annualCost: number;
  initialCash: number;
  annualizedPurchase: number;
  maintenanceAnnual: number;
  emergencyAnnual: number;
  backupAnnual: number;
  horizonYears: number;
  horizonCost: number;
  fiveYearCost: number;
  tenYearCost: number;
  purchasesInHorizon: number;
  chartCumulative: { year: number; cost: number }[];
  chartBreakdown: { label: string; value: number }[];
}

export interface ComparisonBreakdown {
  savingsHorizon: number;
  savingsPercent: number | null;
  breakEvenYears: number | null;
  chartAnnual: { label: string; value: number }[];
  chartCumulativeA: { year: number; cost: number }[];
  chartCumulativeB: { year: number; cost: number }[];
}

export interface PeriodProductsCostResult {
  currency: SupportedCurrency;
  primary: ProductCostBreakdown;
  secondary: ProductCostBreakdown | null;
  comparison: ComparisonBreakdown | null;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type PeriodProductsFieldErrors = {
  form?: string;
  cycleLengthDays?: string;
  periodDurationDays?: string;
  customYears?: string;
  inflationRatePercent?: string;
  taxPercent?: string;
  discountPercent?: string;
  emergencyAnnual?: string;
  backupUnitsPerPeriod?: string;
  backupUnitCost?: string;
  primaryUnitsPerPeriod?: string;
  primaryUnitsPerPackage?: string;
  primaryPackagePrice?: string;
  primaryExtraUnits?: string;
  primaryWastePercent?: string;
  primaryQuantity?: string;
  primaryUnitPrice?: string;
  primaryLifespanYears?: string;
  primaryMaintenance?: string;
  secondaryUnitsPerPeriod?: string;
  secondaryUnitsPerPackage?: string;
  secondaryPackagePrice?: string;
  secondaryExtraUnits?: string;
  secondaryWastePercent?: string;
  secondaryQuantity?: string;
  secondaryUnitPrice?: string;
  secondaryLifespanYears?: string;
  secondaryMaintenance?: string;
};

function sideDefaults(product: ProductKind): PeriodProductSideInput {
  if (product === 'custom') {
    return {
      product: 'custom',
      customName: 'Custom product',
      customCategory: 'disposable',
      unitsPerPeriod: '12',
      unitsPerPackage: '20',
      packagePrice: '10',
      extraUnitsPerPeriod: '0',
      wastePercent: '0',
      quantity: '1',
      unitPrice: '20',
      lifespanYears: '3',
      maintenanceAnnual: '0',
    };
  }
  const d = PRODUCT_DEFAULTS[product];
  return {
    product,
    customName: '',
    customCategory: PRODUCT_CATEGORY[product],
    unitsPerPeriod: d.unitsPerPeriod,
    unitsPerPackage: d.unitsPerPackage,
    packagePrice: d.packagePrice,
    extraUnitsPerPeriod: '0',
    wastePercent: '0',
    quantity: d.quantity,
    unitPrice: d.unitPrice,
    lifespanYears: d.lifespanYears,
    maintenanceAnnual: d.maintenanceAnnual,
  };
}

export function createEmptyInput(): PeriodProductsCostInput {
  return {
    currency: DEFAULT_CURRENCY,
    cycleLengthDays: '28',
    periodDurationDays: '5',
    horizonPreset: '10',
    customYears: '10',
    showInflation: false,
    inflationRatePercent: '0',
    showTax: false,
    taxPercent: '0',
    showDiscount: false,
    discountPercent: '0',
    emergencyAnnual: '0',
    showBackup: false,
    backupUnitsPerPeriod: '0',
    backupUnitCost: '0',
    showComparison: false,
    primary: sideDefaults('tampons'),
    secondary: sideDefaults('menstrual-cup'),
  };
}

export function createBlankInput(): PeriodProductsCostInput {
  const blankSide = (product: ProductKind): PeriodProductSideInput => ({
    ...sideDefaults(product),
    unitsPerPeriod: '',
    unitsPerPackage: '',
    packagePrice: '',
    extraUnitsPerPeriod: '',
    wastePercent: '',
    quantity: '',
    unitPrice: '',
    lifespanYears: '',
    maintenanceAnnual: '',
  });
  return {
    ...createEmptyInput(),
    cycleLengthDays: '',
    periodDurationDays: '',
    customYears: '',
    inflationRatePercent: '',
    taxPercent: '',
    discountPercent: '',
    emergencyAnnual: '',
    backupUnitsPerPeriod: '',
    backupUnitCost: '',
    primary: blankSide('tampons'),
    secondary: blankSide('menstrual-cup'),
  };
}

export function applyProductPreset(
  side: PeriodProductSideInput,
  product: ProductKind
): PeriodProductSideInput {
  return { ...sideDefaults(product), customName: side.customName };
}
