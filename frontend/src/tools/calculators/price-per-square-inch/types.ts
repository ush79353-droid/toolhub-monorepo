/**
 * Price Per Square Inch Calculator — dual options compared by $/in².
 * Currency is denomination-only (no FX). Same currency required to compare.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type AreaUnit = 'sqin' | 'sqft' | 'sqcm' | 'sqm' | 'sqmm' | 'sqyd';

export const AREA_UNITS: { value: AreaUnit; label: string }[] = [
  { value: 'sqin', label: 'in²' },
  { value: 'sqft', label: 'ft²' },
  { value: 'sqcm', label: 'cm²' },
  { value: 'sqm', label: 'm²' },
  { value: 'sqmm', label: 'mm²' },
  { value: 'sqyd', label: 'yd²' },
];

export const DEFAULT_OPTION_CURRENCY: SupportedCurrency = 'USD';

/** Conversion factors into square inches (brief-specified). */
export const SQIN_PER_SQFT = 144;
export const SQIN_PER_SQYD = 1296;
export const SQIN_PER_SQCM = 0.15500031;
export const SQIN_PER_SQM = 1550.0031;
export const SQIN_PER_SQMM = 0.0015500031;

export const MODEL_NOTE =
  'Price per square inch = total cost ÷ area in square inches. ft²/yd²/cm²/m²/mm² convert to in² before comparison. Currency is denomination-only — both options must use the same currency to compare.';

export const DISCLAIMER =
  'Educational unit-price helper only. Does not assess material quality, property condition, or market value beyond the numbers you enter.';

export interface ProductOptionFields {
  area: string;
  areaUnit: AreaUnit;
  cost: string;
  currency: SupportedCurrency;
}

export interface PricePerSquareInchInput {
  optionA: ProductOptionFields;
  optionB: ProductOptionFields;
}

export interface ProductOptionResult {
  area: number;
  areaUnit: AreaUnit;
  areaInSquareInches: number;
  cost: number;
  currency: SupportedCurrency;
  /** Cost ÷ area in the option's selected unit. */
  pricePerUnitArea: number;
  /** Cost ÷ area in square inches (comparison base). */
  pricePerSquareInch: number;
}

export interface PricePerSquareInchResult {
  optionA: ProductOptionResult;
  optionB: ProductOptionResult;
  cheaperOption: 'A' | 'B' | 'equal';
  savingsPerSquareInch: number;
  /** Percentage relative to cheaper PPSI; null when cheaper is 0. */
  savingsPercentage: number | null;
  currency: SupportedCurrency;
  modelNote: string;
  disclaimer: string;
}

export type PricePerSquareInchFieldErrors = {
  form?: string;
  'optionA.area'?: string;
  'optionA.cost'?: string;
  'optionB.area'?: string;
  'optionB.cost'?: string;
};

function defaultOption(
  area: string,
  cost: string,
  unit: AreaUnit = 'sqin'
): ProductOptionFields {
  return {
    area,
    areaUnit: unit,
    cost,
    currency: DEFAULT_OPTION_CURRENCY,
  };
}

/** Worked comparison: A = $200k / 1,000 ft²; B = $180k / 150,000 in². */
export function createEmptyInput(): PricePerSquareInchInput {
  return {
    optionA: defaultOption('1000', '200000', 'sqft'),
    optionB: defaultOption('150000', '180000', 'sqin'),
  };
}

export function createBlankInput(): PricePerSquareInchInput {
  return {
    optionA: defaultOption('', ''),
    optionB: defaultOption('', ''),
  };
}
