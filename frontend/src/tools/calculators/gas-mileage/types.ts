/**
 * Gas Mileage Calculator — odometer fill-up fuel economy (US / Metric / Other).
 */

export type UnitTab = 'us' | 'metric' | 'other';
export type DistanceUnit = 'mi' | 'km';
export type FuelUnit = 'us_gal' | 'imp_gal' | 'L';

export interface GasMileageInput {
  tab: UnitTab;
  currentOdometer: string;
  previousOdometer: string;
  distanceUnit: DistanceUnit;
  fuelAdded: string;
  fuelUnit: FuelUnit;
  fuelPrice: string;
}

export interface GasMileageResult {
  tab: UnitTab;
  distance: number;
  distanceUnit: DistanceUnit;
  fuelAdded: number;
  fuelUnit: FuelUnit;
  distanceMiles: number;
  distanceKm: number;
  fuelUsGal: number;
  fuelImpGal: number;
  fuelLiters: number;
  usMpg: number;
  imperialMpg: number;
  litersPer100Km: number;
  primaryValue: number;
  primaryUnit: string;
  primaryLabel: string;
  fuelCost: number | null;
  costPerDistance: number | null;
  costDistanceUnit: string;
  fuelPrice: number | null;
  formulaUsed: string;
  breakdown: string;
  summaryText: string;
}

export interface GasMileageFieldErrors {
  form?: string;
  currentOdometer?: string;
  previousOdometer?: string;
  fuelAdded?: string;
  fuelPrice?: string;
}

export const MODEL_NOTE =
  'Fuel economy uses distance between fill-ups divided by fuel added. Price is optional. Results are estimates for the measured interval only.';

export const DISCLAIMER =
  'Educational fuel-economy helper. Actual MPG/L/100km varies with driving, weather, vehicle condition, and fuel quality.';

export const GUIDANCE_NOTE =
  'Remember the odometer (or reset the trip counter) at fill-up. Next fill-up, divide miles/km driven by fuel added to get gas mileage.';

export function createDefaultInput(): GasMileageInput {
  return {
    tab: 'us',
    currentOdometer: '12000',
    previousOdometer: '11700',
    distanceUnit: 'mi',
    fuelAdded: '10',
    fuelUnit: 'us_gal',
    fuelPrice: '1',
  };
}

export function createBlankInput(tab: UnitTab = 'us'): GasMileageInput {
  const base: GasMileageInput = {
    tab,
    currentOdometer: '',
    previousOdometer: '',
    distanceUnit: tab === 'metric' ? 'km' : 'mi',
    fuelAdded: '',
    fuelUnit: tab === 'metric' ? 'L' : 'us_gal',
    fuelPrice: '',
  };
  return base;
}

export const TAB_LABEL: Record<UnitTab, string> = {
  us: 'US Units',
  metric: 'Metric Units',
  other: 'Other Units',
};

export const DISTANCE_UNIT_LABEL: Record<DistanceUnit, string> = {
  mi: 'miles',
  km: 'kilometers',
};

export const DISTANCE_UNIT_SHORT: Record<DistanceUnit, string> = {
  mi: 'mi',
  km: 'km',
};

export const FUEL_UNIT_LABEL: Record<FuelUnit, string> = {
  us_gal: 'US gallons',
  imp_gal: 'Imperial gallons',
  L: 'liters',
};

export const FUEL_UNIT_SHORT: Record<FuelUnit, string> = {
  us_gal: 'US gal',
  imp_gal: 'imp gal',
  L: 'L',
};

export const PRICE_UNIT_LABEL: Record<FuelUnit, string> = {
  us_gal: 'per US gallon',
  imp_gal: 'per Imperial gallon',
  L: 'per liter',
};
