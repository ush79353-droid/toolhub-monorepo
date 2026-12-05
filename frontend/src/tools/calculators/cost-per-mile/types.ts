/**
 * Cost per Mile Calculator — dual travel options compared by normalized $/mile.
 * Currency is denomination-only (no FX). Same currency required to compare.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type DistanceUnit = 'mi' | 'km';

export const DISTANCE_UNITS: { value: DistanceUnit; label: string }[] = [
  { value: 'mi', label: 'mi' },
  { value: 'km', label: 'km' },
];

export const DEFAULT_OPTION_CURRENCY: SupportedCurrency = 'PKR';

export const MODEL_NOTE =
  'Cost per mile = total cost ÷ distance in miles. Kilometer distances are converted with 1 mi = 1.609344 km before comparison. Currency is denomination-only — both options must use the same currency to compare.';

export const DISCLAIMER =
  'Educational trip-cost helper only. Does not include taxes, tolls, or depreciation unless you fold them into the total cost you enter.';

export interface CostOptionFields {
  distance: string;
  distanceUnit: DistanceUnit;
  cost: string;
  currency: SupportedCurrency;
}

export interface CostPerMileInput {
  optionA: CostOptionFields;
  optionB: CostOptionFields;
}

export interface CostOptionResult {
  distance: number;
  distanceUnit: DistanceUnit;
  distanceInMiles: number;
  cost: number;
  currency: SupportedCurrency;
  /** Cost ÷ distance in the option's selected unit. */
  pricePerDistance: number;
  /** Cost ÷ distance in miles (comparison base). */
  pricePerMile: number;
}

export interface CostPerMileResult {
  optionA: CostOptionResult;
  optionB: CostOptionResult;
  cheaperOption: 'A' | 'B' | 'equal';
  savingsPerMile: number;
  savingsPercentage: number;
  currency: SupportedCurrency;
  modelNote: string;
  disclaimer: string;
}

export type CostPerMileFieldErrors = {
  form?: string;
  'optionA.distance'?: string;
  'optionA.cost'?: string;
  'optionB.distance'?: string;
  'optionB.cost'?: string;
};

function defaultOption(
  distance: string,
  cost: string,
  unit: DistanceUnit = 'mi'
): CostOptionFields {
  return {
    distance,
    distanceUnit: unit,
    cost,
    currency: DEFAULT_OPTION_CURRENCY,
  };
}

/** Worked example defaults: A = PKR 175 / 350 mi; B slightly higher for demo compare. */
export function createEmptyInput(): CostPerMileInput {
  return {
    optionA: defaultOption('350', '175'),
    optionB: defaultOption('200', '120'),
  };
}

export function createBlankInput(): CostPerMileInput {
  return {
    optionA: defaultOption('', ''),
    optionB: defaultOption('', ''),
  };
}
