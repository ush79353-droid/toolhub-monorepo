/**
 * Price Per Linear Foot Calculator — dual material options compared by $/ft.
 * Currency is denomination-only (no FX). Same currency required to compare.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type LengthUnit = 'ft' | 'in' | 'yd' | 'm' | 'cm' | 'mm';

export const LENGTH_UNITS: { value: LengthUnit; label: string }[] = [
  { value: 'ft', label: 'ft' },
  { value: 'in', label: 'in' },
  { value: 'yd', label: 'yd' },
  { value: 'm', label: 'm' },
  { value: 'cm', label: 'cm' },
  { value: 'mm', label: 'mm' },
];

export const DEFAULT_OPTION_CURRENCY: SupportedCurrency = 'USD';

/** Exact SI foot definition: 1 ft = 0.3048 m. */
export const FEET_PER_METER = 1 / 0.3048; // ≈ 3.280839895013123
export const FEET_PER_INCH = 1 / 12;
export const FEET_PER_YARD = 3;
export const FEET_PER_CM = FEET_PER_METER / 100;
export const FEET_PER_MM = FEET_PER_METER / 1000;

export const MODEL_NOTE =
  'Price per linear foot = total cost ÷ length in feet. Lengths in in/yd/m/cm/mm are converted to feet before comparison. This measures length only—not square or cubic feet. Currency is denomination-only — both options must use the same currency to compare.';

export const DISCLAIMER =
  'Educational material unit-price helper only. Does not assess quality, waste, fittings, or labor beyond the numbers you enter.';

export interface MaterialOptionFields {
  length: string;
  lengthUnit: LengthUnit;
  cost: string;
  currency: SupportedCurrency;
}

export interface PricePerLinearFootInput {
  optionA: MaterialOptionFields;
  optionB: MaterialOptionFields;
}

export interface MaterialOptionResult {
  length: number;
  lengthUnit: LengthUnit;
  lengthInFeet: number;
  cost: number;
  currency: SupportedCurrency;
  /** Cost ÷ length in the option's selected unit. */
  pricePerUnitLength: number;
  /** Cost ÷ length in feet (comparison base). */
  pricePerLinearFoot: number;
}

export interface PricePerLinearFootResult {
  optionA: MaterialOptionResult;
  optionB: MaterialOptionResult;
  cheaperOption: 'A' | 'B' | 'equal';
  savingsPerFoot: number;
  /** Percentage relative to cheaper PPLF; null when cheaper is 0. */
  savingsPercentage: number | null;
  currency: SupportedCurrency;
  modelNote: string;
  disclaimer: string;
}

export type PricePerLinearFootFieldErrors = {
  form?: string;
  'optionA.length'?: string;
  'optionA.cost'?: string;
  'optionB.length'?: string;
  'optionB.cost'?: string;
};

function defaultOption(
  length: string,
  cost: string,
  unit: LengthUnit = 'ft'
): MaterialOptionFields {
  return {
    length,
    lengthUnit: unit,
    cost,
    currency: DEFAULT_OPTION_CURRENCY,
  };
}

/** Worked example: A = $500 / 100 ft; B = $1,200 / 200 ft. */
export function createEmptyInput(): PricePerLinearFootInput {
  return {
    optionA: defaultOption('100', '500'),
    optionB: defaultOption('200', '1200'),
  };
}

export function createBlankInput(): PricePerLinearFootInput {
  return {
    optionA: defaultOption('', ''),
    optionB: defaultOption('', ''),
  };
}
