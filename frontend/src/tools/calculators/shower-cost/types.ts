/**
 * Shower Cost Calculator — water, wastewater, heating energy & household spend.
 * Illustrative tariffs/presets only; not a utility bill guarantee.
 */

import {
  DEFAULT_CURRENCY,
  type SupportedCurrency,
} from '@/tools/shared/currency';

export type DurationUnit = 'seconds' | 'minutes' | 'hours';
export type FrequencyUnit = 'day' | 'week' | 'month';
export type FlowUnit = 'L/min' | 'gal/min' | 'L/h' | 'gal/h';
export type WaterPriceUnit = 'per_m3' | 'per_L' | 'per_gal' | 'per_1000_gal';
export type TempUnit = 'C' | 'F';
export type HeaterType = 'electric' | 'gas' | 'heat-pump';
export type ShowerheadPreset =
  | 'water-saving'
  | 'standard'
  | 'high-flow'
  | 'custom';

export const LITERS_PER_US_GAL = 3.785411784;
export const LITERS_PER_M3 = 1000;
export const CP_KJ_PER_KG_C = 4.186;
export const DAYS_PER_AVG_YEAR = 365.2425;
export const DAYS_PER_AVG_MONTH = DAYS_PER_AVG_YEAR / 12;

/** Illustrative flow presets (L/min) — editable estimates. */
export const SHOWERHEAD_LPM: Record<
  Exclude<ShowerheadPreset, 'custom'>,
  number
> = {
  'water-saving': 6,
  standard: 8,
  'high-flow': 15,
};

export const DURATION_COMPARE_MINUTES = [3, 5, 10, 15, 20, 30] as const;

export const MODEL_NOTE =
  'Estimates: V = flow × minutes; household daily = V × people × showers/day. Heating assumes density ≈ 1 kg/L, c ≈ 4186 J/(kg·K), purchased energy = thermal / η (or / COP for heat pumps). Constant volumetric tariffs. Ignores tank standby, plumbing losses, and tiered bills. Presets are illustrative—not product specs or utility quotes.';

export const DISCLAIMER =
  'Independent Omega Calculators planning tool. Enter your real tariffs. Not a water bill or engineering design tool.';

export interface ShowerCostInput {
  usageOpen: boolean;
  costsOpen: boolean;
  compareOpen: boolean;

  people: string;
  duration: string;
  durationUnit: DurationUnit;
  showersPerPerson: string;
  frequencyUnit: FrequencyUnit;

  showerhead: ShowerheadPreset;
  flowRate: string;
  flowUnit: FlowUnit;

  currency: SupportedCurrency;
  waterPrice: string;
  waterPriceUnit: WaterPriceUnit;
  wastewaterPrice: string;
  wastewaterPriceUnit: WaterPriceUnit;
  includeWastewater: boolean;

  energyPrice: string;
  heaterType: HeaterType;
  heaterEfficiency: string;
  heatPumpCOP: string;

  inletTemp: string;
  showerTemp: string;
  tempUnit: TempUnit;

  compareEnabled: boolean;
  altFlowRate: string;
  altFlowUnit: FlowUnit;
  altDuration: string;
  altDurationUnit: DurationUnit;
  altShowersPerPerson: string;
  altFrequencyUnit: FrequencyUnit;
}

export interface DurationRow {
  minutes: number;
  waterLiters: number;
  cost: number;
}

export interface ShowerCostResult {
  waterPerShowerLiters: number;
  showersPerPersonPerDay: number;
  dailyWaterLiters: number;
  weeklyWaterLiters: number;
  monthlyWaterLiters: number;
  annualWaterLiters: number;

  heatingEnergyKWh: number;
  waterSupplyCostPerShower: number;
  wastewaterCostPerShower: number;
  energyCostPerShower: number;
  totalCostPerShower: number;

  dailyHouseholdCost: number;
  weeklyHouseholdCost: number;
  monthlyHouseholdCost: number;
  annualHouseholdCost: number;

  waterSavedPerShowerLiters: number | null;
  waterSavedDailyLiters: number | null;
  waterSavedMonthlyLiters: number | null;
  waterSavedAnnualLiters: number | null;
  costSavedDaily: number | null;
  costSavedAnnual: number | null;
  percentWaterReduction: number | null;
  alternativeUsesMore: boolean;

  durationTable: DurationRow[];
  recommendations: string[];
  modelNote: string;
  disclaimer: string;
  currency: SupportedCurrency;
}

export type ShowerCostFieldErrors = Partial<
  Record<keyof ShowerCostInput | 'form' | 'temps', string>
>;

export function createEmptyInput(): ShowerCostInput {
  return {
    usageOpen: true,
    costsOpen: true,
    compareOpen: false,
    people: '4',
    duration: '10',
    durationUnit: 'minutes',
    showersPerPerson: '1',
    frequencyUnit: 'day',
    showerhead: 'standard',
    flowRate: '8',
    flowUnit: 'L/min',
    currency: DEFAULT_CURRENCY,
    waterPrice: '2.50',
    waterPriceUnit: 'per_m3',
    wastewaterPrice: '1.00',
    wastewaterPriceUnit: 'per_m3',
    includeWastewater: true,
    energyPrice: '0.15',
    heaterType: 'electric',
    heaterEfficiency: '90',
    heatPumpCOP: '3',
    inletTemp: '15',
    showerTemp: '40',
    tempUnit: 'C',
    compareEnabled: false,
    altFlowRate: '6',
    altFlowUnit: 'L/min',
    altDuration: '8',
    altDurationUnit: 'minutes',
    altShowersPerPerson: '1',
    altFrequencyUnit: 'day',
  };
}

export function createBlankInput(): ShowerCostInput {
  const e = createEmptyInput();
  return {
    ...e,
    people: '',
    duration: '',
    showersPerPerson: '',
    flowRate: '',
    waterPrice: '',
    wastewaterPrice: '',
    energyPrice: '',
    heaterEfficiency: '',
    heatPumpCOP: '',
    inletTemp: '',
    showerTemp: '',
    altFlowRate: '',
    altDuration: '',
    altShowersPerPerson: '',
  };
}

export const EXAMPLE_PATCH: Partial<ShowerCostInput> = {
  people: '4',
  duration: '10',
  durationUnit: 'minutes',
  showersPerPerson: '1',
  frequencyUnit: 'day',
  flowRate: '8',
  flowUnit: 'L/min',
  waterPrice: '2.50',
  waterPriceUnit: 'per_m3',
  wastewaterPrice: '1.00',
  wastewaterPriceUnit: 'per_m3',
  includeWastewater: true,
  energyPrice: '0.15',
  heaterType: 'electric',
  heaterEfficiency: '90',
  inletTemp: '15',
  showerTemp: '40',
  tempUnit: 'C',
};
