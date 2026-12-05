/**
 * Fuel Consumption Calculator — distance/fuel ↔ economy/consumption + trip cost.
 * CurrencySelect = denomination only — no live FX.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type DistanceUnit = 'km' | 'mi' | 'm';
export type FuelVolumeUnit = 'L' | 'us-gal' | 'imp-gal';
export type EconomyUnit =
  | 'km/L'
  | 'us-mpg'
  | 'imp-mpg'
  | 'mi/L'
  | 'L/100km';
export type ConsumptionUnit = 'L/100km' | 'km/L' | 'us-mpg' | 'imp-mpg';
export type FuelPriceUnit = 'per-L' | 'per-us-gal' | 'per-imp-gal';

/** Last user-edited primary field — drives which values are derived. */
export type LastEdited =
  | 'distance'
  | 'fuelUsed'
  | 'fuelEconomy'
  | 'fuelConsumption';

export const DISTANCE_LABELS: Record<DistanceUnit, string> = {
  km: 'km',
  mi: 'mi',
  m: 'm',
};

export const VOLUME_LABELS: Record<FuelVolumeUnit, string> = {
  L: 'L',
  'us-gal': 'US gal',
  'imp-gal': 'Imperial gal',
};

export const ECONOMY_LABELS: Record<EconomyUnit, string> = {
  'km/L': 'km/L',
  'us-mpg': 'mpg (US)',
  'imp-mpg': 'mpg (Imperial)',
  'mi/L': 'mi/L',
  'L/100km': 'L/100 km',
};

export const CONSUMPTION_LABELS: Record<ConsumptionUnit, string> = {
  'L/100km': 'L/100 km',
  'km/L': 'km/L',
  'us-mpg': 'mpg (US)',
  'imp-mpg': 'mpg (Imperial)',
};

export const PRICE_LABELS: Record<FuelPriceUnit, string> = {
  'per-L': '/ L',
  'per-us-gal': '/ US gal',
  'per-imp-gal': '/ Imperial gal',
};

export const MODEL_NOTE =
  'Fuel consumption (L/100 km) and fuel economy (km/L, MPG) describe the same efficiency inversely. Higher MPG / km/L is better; lower L/100 km is better. US and Imperial gallons differ.';

export const DISCLAIMER =
  'Educational estimate only—not OEM ratings, WLTP/EPA lab results, or trip planning software. Real consumption varies with load, speed, weather, and driving style.';

export interface FuelConsumptionInput {
  distance: string;
  distanceUnit: DistanceUnit;
  fuelUsed: string;
  fuelUsedUnit: FuelVolumeUnit;
  fuelEconomy: string;
  fuelEconomyUnit: EconomyUnit;
  fuelConsumption: string;
  fuelConsumptionUnit: ConsumptionUnit;
  lastEdited: LastEdited;
  tripOpen: boolean;
  fuelPrice: string;
  fuelPriceUnit: FuelPriceUnit;
  currency: SupportedCurrency;
}

export interface FuelConsumptionResult {
  distanceKm: number;
  fuelLiters: number;
  kmPerLiter: number;
  litersPer100Km: number;
  usMpg: number;
  impMpg: number;
  displayDistance: number;
  displayFuel: number;
  displayEconomy: number;
  displayConsumption: number;
  tripFuelLiters: number | null;
  tripCost: number | null;
  pricePerLiter: number | null;
  steps: string[];
  modelNote: string;
  disclaimer: string;
}

export type FuelConsumptionFieldErrors = {
  form?: string;
  distance?: string;
  fuelUsed?: string;
  fuelEconomy?: string;
  fuelConsumption?: string;
  fuelPrice?: string;
};

/** Screenshot/reference: 1000 km · 75 L → 7.5 L/100 km. */
export function createEmptyInput(): FuelConsumptionInput {
  return {
    distance: '1000',
    distanceUnit: 'km',
    fuelUsed: '75',
    fuelUsedUnit: 'L',
    fuelEconomy: '',
    fuelEconomyUnit: 'km/L',
    fuelConsumption: '',
    fuelConsumptionUnit: 'L/100km',
    lastEdited: 'distance',
    tripOpen: false,
    fuelPrice: '',
    fuelPriceUnit: 'per-L',
    currency: 'USD',
  };
}

export function createBlankInput(): FuelConsumptionInput {
  return {
    ...createEmptyInput(),
    distance: '',
    fuelUsed: '',
    fuelEconomy: '',
    fuelConsumption: '',
    fuelPrice: '',
    lastEdited: 'distance',
  };
}
