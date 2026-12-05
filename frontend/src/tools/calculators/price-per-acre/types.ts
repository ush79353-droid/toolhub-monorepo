/**
 * Price per Acre Calculator — dual land options compared by normalized $/acre.
 * Currency is denomination-only (no FX). Same currency required to compare.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type LandAreaUnit = 'acre' | 'sqft' | 'sqm' | 'hectare' | 'sqyd';

export const LAND_AREA_UNITS: { value: LandAreaUnit; label: string }[] = [
  { value: 'acre', label: 'acres' },
  { value: 'sqft', label: 'sq ft' },
  { value: 'sqm', label: 'sq m' },
  { value: 'hectare', label: 'ha' },
  { value: 'sqyd', label: 'sq yd' },
];

export const DEFAULT_OPTION_CURRENCY: SupportedCurrency = 'USD';

/** Exact international acre definitions used for conversion. */
export const SQ_FT_PER_ACRE = 43_560;
export const SQ_M_PER_ACRE = 4046.8564224;
export const ACRES_PER_HECTARE = 2.471053814671653;
export const SQ_YD_PER_ACRE = 4840;

export const MODEL_NOTE =
  'Price per acre = total cost ÷ land area in acres. Areas in sq ft, sq m, hectares, or sq yd are converted to acres before comparison. Currency is denomination-only — both options must use the same currency to compare.';

export const DISCLAIMER =
  'Educational land unit-price helper only. Does not assess land quality, zoning, utilities, access, or market value beyond the numbers you enter.';

export interface LandOptionFields {
  area: string;
  areaUnit: LandAreaUnit;
  cost: string;
  currency: SupportedCurrency;
}

export interface PricePerAcreInput {
  optionA: LandOptionFields;
  optionB: LandOptionFields;
}

export interface LandOptionResult {
  area: number;
  areaUnit: LandAreaUnit;
  areaInAcres: number;
  cost: number;
  currency: SupportedCurrency;
  /** Cost ÷ area in the option's selected unit. */
  pricePerUnitArea: number;
  /** Cost ÷ area in acres (comparison base). */
  pricePerAcre: number;
}

export interface PricePerAcreResult {
  optionA: LandOptionResult;
  optionB: LandOptionResult;
  cheaperOption: 'A' | 'B' | 'equal';
  savingsPerAcre: number;
  /** Percentage relative to cheaper PPA; null when cheaper PPA is 0. */
  savingsPercentage: number | null;
  currency: SupportedCurrency;
  modelNote: string;
  disclaimer: string;
}

export type PricePerAcreFieldErrors = {
  form?: string;
  'optionA.area'?: string;
  'optionA.cost'?: string;
  'optionB.area'?: string;
  'optionB.cost'?: string;
};

function defaultOption(
  area: string,
  cost: string,
  unit: LandAreaUnit = 'acre'
): LandOptionFields {
  return {
    area,
    areaUnit: unit,
    cost,
    currency: DEFAULT_OPTION_CURRENCY,
  };
}

/** Worked example defaults: A = $309,900 / 26 ac; B = $247,500 / 18 ac. */
export function createEmptyInput(): PricePerAcreInput {
  return {
    optionA: defaultOption('26', '309900'),
    optionB: defaultOption('18', '247500'),
  };
}

export function createBlankInput(): PricePerAcreInput {
  return {
    optionA: defaultOption('', ''),
    optionB: defaultOption('', ''),
  };
}
