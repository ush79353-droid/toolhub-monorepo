/**
 * Price per Ounce Calculator — dual product options compared by $/oz.
 * Currency is denomination-only (no FX). Same currency required to compare.
 * Weight only — not fluid ounces.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type MeasureType = 'weight';

export const MEASURE_TYPES: { value: MeasureType; label: string }[] = [
  { value: 'weight', label: 'Weight' },
];

export type WeightUnit = 'oz' | 'lb' | 'g' | 'kg' | 'mg';

export const WEIGHT_UNITS: { value: WeightUnit; label: string }[] = [
  { value: 'oz', label: 'oz' },
  { value: 'lb', label: 'lb' },
  { value: 'g', label: 'g' },
  { value: 'kg', label: 'kg' },
  { value: 'mg', label: 'mg' },
];

export const DEFAULT_OPTION_CURRENCY: SupportedCurrency = 'USD';

/** Avoirdupois: 1 lb = 16 oz; 1 oz = 28.349523125 g. */
export const OZ_PER_LB = 16;
export const GRAMS_PER_OZ = 28.349523125;
export const OZ_PER_GRAM = 1 / GRAMS_PER_OZ; // ≈ 0.03527396194958
export const OZ_PER_KG = 1000 * OZ_PER_GRAM; // ≈ 35.27396194958
export const OZ_PER_MG = OZ_PER_GRAM / 1000;

export const MODEL_NOTE =
  'Price per ounce = total cost ÷ weight in avoirdupois ounces. lb/g/kg/mg convert to ounces before comparison. This is weight (oz), not fluid ounces. Currency is denomination-only — both options must use the same currency to compare.';

export const DISCLAIMER =
  'Educational unit-price helper only. Does not assess quality, brand, or package waste beyond the numbers you enter.';

export interface ProductOptionFields {
  weight: string;
  weightUnit: WeightUnit;
  cost: string;
  currency: SupportedCurrency;
}

export interface PricePerOunceInput {
  measureType: MeasureType;
  optionA: ProductOptionFields;
  optionB: ProductOptionFields;
}

export interface ProductOptionResult {
  weight: number;
  weightUnit: WeightUnit;
  weightInOunces: number;
  cost: number;
  currency: SupportedCurrency;
  /** Cost ÷ weight in the option's selected unit. */
  pricePerUnitWeight: number;
  /** Cost ÷ weight in ounces (comparison base). */
  pricePerOunce: number;
}

export interface PricePerOunceResult {
  optionA: ProductOptionResult;
  optionB: ProductOptionResult;
  cheaperOption: 'A' | 'B' | 'equal';
  savingsPerOunce: number;
  /** Percentage relative to cheaper PPO; null when cheaper is 0. */
  savingsPercentage: number | null;
  currency: SupportedCurrency;
  modelNote: string;
  disclaimer: string;
}

export type PricePerOunceFieldErrors = {
  form?: string;
  'optionA.weight'?: string;
  'optionA.cost'?: string;
  'optionB.weight'?: string;
  'optionB.cost'?: string;
};

function defaultOption(
  weight: string,
  cost: string,
  unit: WeightUnit = 'oz'
): ProductOptionFields {
  return {
    weight,
    weightUnit: unit,
    cost,
    currency: DEFAULT_OPTION_CURRENCY,
  };
}

/** Worked example: A = $20 / 10 oz; B = $30 / 20 oz. */
export function createEmptyInput(): PricePerOunceInput {
  return {
    measureType: 'weight',
    optionA: defaultOption('10', '20'),
    optionB: defaultOption('20', '30'),
  };
}

export function createBlankInput(): PricePerOunceInput {
  return {
    measureType: 'weight',
    optionA: defaultOption('', ''),
    optionB: defaultOption('', ''),
  };
}
