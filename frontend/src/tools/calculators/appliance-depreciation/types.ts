/**
 * Appliance Depreciation Calculator — declining-balance / straight-line estimates.
 * Money is denomination-only (no FX). Rates/lives are illustrative defaults.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type DepreciationMethod = 'declining-balance' | 'straight-line';

export type AgeUnit = 'years' | 'months';

export type ApplianceCondition = 'excellent' | 'good' | 'fair' | 'poor';

export type ApplianceType =
  | 'refrigerator'
  | 'freezer'
  | 'dishwasher'
  | 'washing-machine'
  | 'clothes-dryer'
  | 'electric-oven'
  | 'gas-oven'
  | 'microwave-oven'
  | 'air-conditioner'
  | 'water-heater'
  | 'space-heater'
  | 'vacuum-cleaner'
  | 'coffee-machine'
  | 'television'
  | 'other';

export const APPLIANCE_LABELS: Record<ApplianceType, string> = {
  refrigerator: 'Refrigerator',
  freezer: 'Freezer',
  dishwasher: 'Dishwasher',
  'washing-machine': 'Washing Machine',
  'clothes-dryer': 'Clothes Dryer',
  'electric-oven': 'Electric Oven',
  'gas-oven': 'Gas Oven',
  'microwave-oven': 'Microwave Oven',
  'air-conditioner': 'Air Conditioner',
  'water-heater': 'Water Heater',
  'space-heater': 'Space Heater',
  'vacuum-cleaner': 'Vacuum Cleaner',
  'coffee-machine': 'Coffee Machine',
  television: 'Television',
  other: 'Other Appliance',
};

export const APPLIANCE_TYPES: readonly ApplianceType[] = [
  'refrigerator',
  'freezer',
  'dishwasher',
  'washing-machine',
  'clothes-dryer',
  'electric-oven',
  'gas-oven',
  'microwave-oven',
  'air-conditioner',
  'water-heater',
  'space-heater',
  'vacuum-cleaner',
  'coffee-machine',
  'television',
  'other',
];

export const METHOD_LABELS: Record<DepreciationMethod, string> = {
  'declining-balance': 'Declining balance',
  'straight-line': 'Straight line',
};

export const CONDITION_LABELS: Record<ApplianceCondition, string> = {
  excellent: 'Excellent',
  good: 'Good',
  fair: 'Fair',
  poor: 'Poor',
};

export interface DepreciationScheduleRow {
  year: number;
  openingValue: number;
  depreciation: number;
  closingValue: number;
  accumulatedDepreciation: number;
}

export interface ApplianceDepreciationInput {
  applianceType: ApplianceType;
  annualRatePercent: string;
  age: string;
  ageUnit: AgeUnit;
  replacementCost: string;
  currency: SupportedCurrency;
  showAdvanced: boolean;
  originalPurchasePrice: string;
  usefulLifeYears: string;
  residualValue: string;
  method: DepreciationMethod;
  condition: ApplianceCondition;
}

export interface ApplianceDepreciationResult {
  applianceType: ApplianceType;
  method: DepreciationMethod;
  startingValue: number;
  ageYears: number;
  annualRate: number;
  usefulLifeYears: number;
  residualValue: number;
  currentValue: number;
  accumulatedDepreciation: number;
  remainingPercentage: number;
  depreciatedPercentage: number;
  originalPurchasePrice: number | null;
  condition: ApplianceCondition;
  currency: SupportedCurrency;
  schedule: DepreciationScheduleRow[];
  chartPoints: { year: number; value: number }[];
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type ApplianceDepreciationFieldErrors = {
  annualRatePercent?: string;
  age?: string;
  replacementCost?: string;
  originalPurchasePrice?: string;
  usefulLifeYears?: string;
  residualValue?: string;
  form?: string;
};

export function createEmptyInput(): ApplianceDepreciationInput {
  return {
    applianceType: 'refrigerator',
    annualRatePercent: '10',
    age: '4',
    ageUnit: 'years',
    replacementCost: '1000',
    currency: DEFAULT_CURRENCY,
    showAdvanced: false,
    originalPurchasePrice: '',
    usefulLifeYears: '10',
    residualValue: '0',
    method: 'declining-balance',
    condition: 'good',
  };
}

export function createBlankInput(): ApplianceDepreciationInput {
  return {
    ...createEmptyInput(),
    annualRatePercent: '',
    age: '',
    replacementCost: '',
    originalPurchasePrice: '',
    usefulLifeYears: '',
    residualValue: '',
  };
}
