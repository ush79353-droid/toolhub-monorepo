/**
 * Fuel Distance Calculator — efficiency × quantity → distance (+ trip cost).
 * CurrencySelect = denomination only — no live FX.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type EfficiencyUnit = 'km/L' | 'us-mpg' | 'imp-mpg' | 'L/100km';
export type FuelVolumeUnit = 'L' | 'us-gal' | 'imp-gal';
export type DistanceUnit = 'km' | 'mi';
export type FuelPriceUnit = 'per-L' | 'per-us-gal' | 'per-imp-gal';

export const EFFICIENCY_LABELS: Record<EfficiencyUnit, string> = {
  'km/L': 'km/L',
  'us-mpg': 'mpg (US)',
  'imp-mpg': 'mpg (Imperial)',
  'L/100km': 'L/100 km',
};

export const VOLUME_LABELS: Record<FuelVolumeUnit, string> = {
  L: 'L',
  'us-gal': 'US gal',
  'imp-gal': 'Imperial gal',
};

export const DISTANCE_LABELS: Record<DistanceUnit, string> = {
  km: 'km',
  mi: 'mi',
};

export const PRICE_LABELS: Record<FuelPriceUnit, string> = {
  'per-L': '/ L',
  'per-us-gal': '/ US gal',
  'per-imp-gal': '/ Imperial gal',
};

export const MODEL_NOTE =
  'Distance = fuel quantity × fuel efficiency (compatible units). Internally: liters × km/L → km. US and Imperial gallons differ.';

export const DISCLAIMER =
  'Educational range estimate only—not OEM range claims or navigation guidance. Real distance varies with load, speed, terrain, and weather.';

export interface FuelDistanceInput {
  efficiency: string;
  efficiencyUnit: EfficiencyUnit;
  quantity: string;
  quantityUnit: FuelVolumeUnit;
  distanceUnit: DistanceUnit;
  tripOpen: boolean;
  fuelPrice: string;
  fuelPriceUnit: FuelPriceUnit;
  currency: SupportedCurrency;
}

export interface FuelDistanceResult {
  liters: number;
  kmPerLiter: number;
  distanceKm: number;
  distanceMi: number;
  displayDistance: number;
  tripCost: number | null;
  pricePerLiter: number | null;
  steps: string[];
  modelNote: string;
  disclaimer: string;
}

export type FuelDistanceFieldErrors = {
  form?: string;
  efficiency?: string;
  quantity?: string;
  fuelPrice?: string;
};

/** Default: 15 km/L · 40 L → 600 km. */
export function createEmptyInput(): FuelDistanceInput {
  return {
    efficiency: '15',
    efficiencyUnit: 'km/L',
    quantity: '40',
    quantityUnit: 'L',
    distanceUnit: 'km',
    tripOpen: false,
    fuelPrice: '',
    fuelPriceUnit: 'per-L',
    currency: 'USD',
  };
}

export function createBlankInput(): FuelDistanceInput {
  return {
    ...createEmptyInput(),
    efficiency: '',
    quantity: '',
    fuelPrice: '',
  };
}
