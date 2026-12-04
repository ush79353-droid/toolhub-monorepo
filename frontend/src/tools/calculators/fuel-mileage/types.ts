/**
 * Fuel Mileage Calculator — distance ÷ fuel → efficiency (+ cost / consumption).
 * CurrencySelect = denomination only — no live FX.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type DistanceUnit = 'km' | 'mi';
export type FuelVolumeUnit = 'L' | 'us-gal' | 'imp-gal';
export type MileageUnit =
  | 'km/L'
  | 'mi/L'
  | 'us-mpg'
  | 'imp-mpg'
  | 'L/100km';
export type ConsumptionUnit = 'L/100km' | 'L/100mi' | 'us-gal/100mi' | 'imp-gal/100mi';
export type FuelPriceUnit = 'per-L' | 'per-us-gal' | 'per-imp-gal';

export const DISTANCE_LABELS: Record<DistanceUnit, string> = {
  km: 'km',
  mi: 'mi',
};

export const VOLUME_LABELS: Record<FuelVolumeUnit, string> = {
  L: 'L',
  'us-gal': 'US gal',
  'imp-gal': 'Imperial gal',
};

export const MILEAGE_LABELS: Record<MileageUnit, string> = {
  'km/L': 'km/L',
  'mi/L': 'mi/L',
  'us-mpg': 'mpg (US)',
  'imp-mpg': 'mpg (Imperial)',
  'L/100km': 'L/100 km',
};

export const CONSUMPTION_LABELS: Record<ConsumptionUnit, string> = {
  'L/100km': 'L/100 km',
  'L/100mi': 'L/100 mi',
  'us-gal/100mi': 'US gal/100 mi',
  'imp-gal/100mi': 'Imperial gal/100 mi',
};

export const PRICE_LABELS: Record<FuelPriceUnit, string> = {
  'per-L': '/ L',
  'per-us-gal': '/ US gal',
  'per-imp-gal': '/ Imperial gal',
};

export const MODEL_NOTE =
  'Fuel mileage = distance traveled ÷ fuel used (compatible units). Internally: km ÷ L → km/L. US and Imperial gallons differ.';

export const DISCLAIMER =
  'Educational estimate only—not OEM ratings, WLTP/EPA lab results, or trip planning software. Real mileage varies with load, speed, terrain, and driving style.';

export interface FuelMileageInput {
  distance: string;
  distanceUnit: DistanceUnit;
  fuelUsed: string;
  fuelUsedUnit: FuelVolumeUnit;
  mileageUnit: MileageUnit;
  accordionOpen: boolean;
  fuelPrice: string;
  fuelPriceUnit: FuelPriceUnit;
  currency: SupportedCurrency;
  consumptionUnit: ConsumptionUnit;
}

export interface FuelMileageResult {
  distanceKm: number;
  distanceMi: number;
  liters: number;
  kmPerLiter: number;
  displayMileage: number;
  litersPer100Km: number;
  displayConsumption: number;
  tripCost: number | null;
  pricePerLiter: number | null;
  steps: string[];
  modelNote: string;
  disclaimer: string;
}

export type FuelMileageFieldErrors = {
  form?: string;
  distance?: string;
  fuelUsed?: string;
  fuelPrice?: string;
};

/** Default: 500 km · 25 L → 20 km/L. */
export function createEmptyInput(): FuelMileageInput {
  return {
    distance: '500',
    distanceUnit: 'km',
    fuelUsed: '25',
    fuelUsedUnit: 'L',
    mileageUnit: 'km/L',
    accordionOpen: false,
    fuelPrice: '',
    fuelPriceUnit: 'per-L',
    currency: 'USD',
    consumptionUnit: 'L/100km',
  };
}

export function createBlankInput(): FuelMileageInput {
  return {
    ...createEmptyInput(),
    distance: '',
    fuelUsed: '',
    fuelPrice: '',
  };
}
