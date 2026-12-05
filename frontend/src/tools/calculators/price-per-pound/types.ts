/**
 * Price per Pound Calculator — dual product options compared by $/lb.
 * Currency is denomination-only (no FX). Same currency required to compare.
 * Weight only — not fluid ounces.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type MeasureType = 'weight';

export const MEASURE_TYPES: { value: MeasureType; label: string }[] = [
  { value: 'weight', label: 'Weight' },
];

export type WeightUnit = 'lb' | 'oz' | 'g' | 'kg' | 'mg';

export const WEIGHT_UNITS: { value: WeightUnit; label: string }[] = [
  { value: 'lb', label: 'lb' },
  { value: 'oz', label: 'oz' },
  { value: 'g', label: 'g' },
  { value: 'kg', label: 'kg' },
  { value: 'mg', label: 'mg' },
];

export const DEFAULT_OPTION_CURRENCY: SupportedCurrency = 'USD';

/** Avoirdupois conversions into pounds. */
export const LB_PER_OZ = 0.0625;
export const LB_PER_GRAM = 0.00220462262;
export const LB_PER_KG = 2.20462262185;
export const LB_PER_MG = 0.00000220462262;

export const MODEL_NOTE =
  'Price per pound = total cost ÷ weight in avoirdupois pounds. oz/g/kg/mg convert to pounds before comparison. This is weight (lb), not fluid volume. Currency is denomination-only — both options must use the same currency to compare.';

export const DISCLAIMER =
  'Educational unit-price helper only. Does not assess quality, brand, or package waste beyond the numbers you enter.';

export interface ProductOptionFields {
  weight: string;
  weightUnit: WeightUnit;
  cost: string;
  currency: SupportedCurrency;
}

export interface PricePerPoundInput {
  measureType: MeasureType;
  optionA: ProductOptionFields;
  optionB: ProductOptionFields;
}

export interface ProductOptionResult {
  weight: number;
  weightUnit: WeightUnit;
  weightInPounds: number;
  cost: number;
  currency: SupportedCurrency;
  /** Cost ÷ weight in the option's selected unit. */
  pricePerUnitWeight: number;
  /** Cost ÷ weight in pounds (comparison base). */
  pricePerPound: number;
}

export interface PricePerPoundResult {
  optionA: ProductOptionResult;
  optionB: ProductOptionResult;
  cheaperOption: 'A' | 'B' | 'equal';
  savingsPerPound: number;
  /** Percentage relative to cheaper PPP; null when cheaper is 0. */
  savingsPercentage: number | null;
  currency: SupportedCurrency;
  modelNote: string;
  disclaimer: string;
}

export type PricePerPoundFieldErrors = {
  form?: string;
  'optionA.weight'?: string;
  'optionA.cost'?: string;
  'optionB.weight'?: string;
  'optionB.cost'?: string;
};

function defaultOption(
  weight: string,
  cost: string,
  unit: WeightUnit = 'lb'
): ProductOptionFields {
  return {
    weight,
    weightUnit: unit,
    cost,
    currency: DEFAULT_OPTION_CURRENCY,
  };
}

/** Worked example: A = $40 / 10 lb; B = $60 / 20 lb. */
export function createEmptyInput(): PricePerPoundInput {
  return {
    measureType: 'weight',
    optionA: defaultOption('10', '40'),
    optionB: defaultOption('20', '60'),
  };
}

export function createBlankInput(): PricePerPoundInput {
  return {
    measureType: 'weight',
    optionA: defaultOption('', ''),
    optionB: defaultOption('', ''),
  };
}
