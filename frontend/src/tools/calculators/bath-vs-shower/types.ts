/**
 * Bath vs Shower Calculator — water, heating energy, and cost comparison.
 * Illustrative household assumptions; not a utility bill guarantee.
 */

import {
  DEFAULT_CURRENCY,
  type SupportedCurrency,
} from '@/tools/shared/currency';

export type ComparisonPeriod = 'per_use' | 'week' | 'month' | 'year';
export type ShowerheadType =
  | 'water-saving'
  | 'standard'
  | 'high-flow'
  | 'custom';
export type BathtubType = 'small' | 'standard' | 'large' | 'custom';
export type BathVolumeMode = 'direct' | 'capacity-fill';
export type HeaterType = 'electric' | 'gas' | 'heat-pump';
export type FlowUnit = 'lpm' | 'gpm';
export type VolumeUnit = 'L' | 'gal';
export type TempUnit = 'C' | 'F';
export type DurationUnit = 'seconds' | 'minutes' | 'hours';

export const LITERS_PER_US_GAL = 3.785411784;
export const CP_KJ_PER_KG_C = 4.186;
export const WEEKS_PER_YEAR = 52;

/** Illustrative flow presets (L/min) — editable estimates. */
export const SHOWERHEAD_LPM: Record<Exclude<ShowerheadType, 'custom'>, number> =
  {
    'water-saving': 6,
    standard: 9.5,
    'high-flow': 15,
  };

/** Illustrative usable bathtub capacities (L). */
export const BATHTUB_CAPACITY_L: Record<
  Exclude<BathtubType, 'custom'>,
  number
> = {
  small: 80,
  standard: 160,
  large: 200,
};

export const MODEL_NOTE =
  'Simplified estimates: water volume × local rates + thermal heating with heater efficiency/COP. Ignores plumbing losses, tank standby, mixing details, and wastewater treatment. Presets are illustrative. Unequal weekly frequencies are not the same as per-event efficiency. Not a utility bill or life-cycle footprint.';

export const DISCLAIMER =
  'Independent Omega Calculators planning tool. Local tariffs and hardware vary—verify with your utility and fixtures.';

export interface BathVsShowerInput {
  settingsOpen: boolean;
  showerOpen: boolean;
  bathOpen: boolean;
  costsOpen: boolean;

  period: ComparisonPeriod;
  currency: SupportedCurrency;

  showerhead: ShowerheadType;
  flowRate: string;
  flowUnit: FlowUnit;
  duration: string;
  durationUnit: DurationUnit;
  showerTemp: string;
  showerTempUnit: TempUnit;
  showersPerWeek: string;

  bathtub: BathtubType;
  bathVolumeMode: BathVolumeMode;
  bathVolume: string;
  bathCapacity: string;
  fillPercent: string;
  volumeUnit: VolumeUnit;
  bathTemp: string;
  bathTempUnit: TempUnit;
  bathsPerWeek: string;

  waterPricePerM3: string;
  inletTemp: string;
  inletTempUnit: TempUnit;
  heaterType: HeaterType;
  heaterEfficiency: string;
  heatPumpCOP: string;
  electricityPricePerKwh: string;
  gasPricePerKwh: string;
  electricEmissionsKgPerKwh: string;
  gasEmissionsKgPerKwh: string;
}

export interface UsageResult {
  waterLiters: number;
  thermalEnergyKwh: number;
  purchasedEnergyKwh: number;
  waterCost: number;
  heatingCost: number;
  totalCost: number;
  emissionsKg: number | null;
}

export interface BathVsShowerResult {
  showerPerUse: UsageResult;
  bathPerUse: UsageResult;

  waterDiffPerUseL: number;
  energyDiffPerUseKwh: number;
  costDiffPerUse: number;

  /** Current habit totals for selected period (uses each frequency). */
  showerPeriod: UsageResult;
  bathPeriod: UsageResult;
  periodLabel: string;
  periodEventsShower: number;
  periodEventsBath: number;

  /** Equal-frequency substitution: N = baths/week annualized (or 1 for per_use). */
  substitutionEvents: number;
  substitutionSavings: number;
  substitutionWaterSavedL: number;
  substitutionEnergySavedKwh: number;

  waterWinner: 'shower' | 'bath' | 'tie';
  costWinner: 'shower' | 'bath' | 'tie';
  recommendations: string[];
  modelNote: string;
  disclaimer: string;
  currency: SupportedCurrency;
}

export type BathVsShowerFieldErrors = Partial<
  Record<keyof BathVsShowerInput | 'form', string>
>;

export function createEmptyInput(): BathVsShowerInput {
  return {
    settingsOpen: true,
    showerOpen: true,
    bathOpen: true,
    costsOpen: true,
    period: 'year',
    currency: DEFAULT_CURRENCY,
    showerhead: 'standard',
    flowRate: '9.5',
    flowUnit: 'lpm',
    duration: '8',
    durationUnit: 'minutes',
    showerTemp: '40',
    showerTempUnit: 'C',
    showersPerWeek: '7',
    bathtub: 'standard',
    bathVolumeMode: 'direct',
    bathVolume: '120',
    bathCapacity: '160',
    fillPercent: '75',
    volumeUnit: 'L',
    bathTemp: '40',
    bathTempUnit: 'C',
    bathsPerWeek: '3',
    waterPricePerM3: '2.50',
    inletTemp: '15',
    inletTempUnit: 'C',
    heaterType: 'electric',
    heaterEfficiency: '90',
    heatPumpCOP: '3',
    electricityPricePerKwh: '0.15',
    gasPricePerKwh: '0.08',
    electricEmissionsKgPerKwh: '0.4',
    gasEmissionsKgPerKwh: '0.2',
  };
}

export function createBlankInput(): BathVsShowerInput {
  const e = createEmptyInput();
  return {
    ...e,
    flowRate: '',
    duration: '',
    showerTemp: '',
    showersPerWeek: '',
    bathVolume: '',
    bathCapacity: '',
    fillPercent: '',
    bathTemp: '',
    bathsPerWeek: '',
    waterPricePerM3: '',
    inletTemp: '',
    heaterEfficiency: '',
    heatPumpCOP: '',
    electricityPricePerKwh: '',
    gasPricePerKwh: '',
    electricEmissionsKgPerKwh: '',
    gasEmissionsKgPerKwh: '',
  };
}

export const EXAMPLE_PATCH: Partial<BathVsShowerInput> = {
  period: 'year',
  showerhead: 'standard',
  flowRate: '9.5',
  flowUnit: 'lpm',
  duration: '8',
  durationUnit: 'minutes',
  showerTemp: '40',
  showersPerWeek: '7',
  bathtub: 'standard',
  bathVolumeMode: 'direct',
  bathVolume: '120',
  bathsPerWeek: '3',
  waterPricePerM3: '2.50',
  inletTemp: '15',
  heaterType: 'electric',
  heaterEfficiency: '90',
  electricityPricePerKwh: '0.15',
};
