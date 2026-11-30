/**
 * Hot Tub Cost Calculator — electricity & operating cost estimates.
 * Currency is denomination-only (no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type CalcMode = 'basic' | 'advanced';
export type PowerUnit = 'W' | 'kW';
export type UsageUnit = 'min-day' | 'h-day' | 'h-week' | 'h-month';
export type VolumeUnit = 'L' | 'gal-us' | 'gal-imp';
export type TempUnit = 'C' | 'F';
export type RateMode = 'fixed' | 'tou';
export type StandbyMode = 'power' | 'kwh-day';
export type HeatingFrequency =
  | 'initial-only'
  | 'per-use'
  | 'weekly'
  | 'custom-month';

export const POWER_UNIT_LABELS: Record<PowerUnit, string> = {
  W: 'W',
  kW: 'kW',
};

export const USAGE_UNIT_LABELS: Record<UsageUnit, string> = {
  'min-day': 'Minutes / day',
  'h-day': 'Hours / day',
  'h-week': 'Hours / week',
  'h-month': 'Hours / month',
};

export const VOLUME_UNIT_LABELS: Record<VolumeUnit, string> = {
  L: 'Liters',
  'gal-us': 'US gallons',
  'gal-imp': 'Imperial gallons',
};

export const TEMP_UNIT_LABELS: Record<TempUnit, string> = {
  C: '°C',
  F: '°F',
};

export const HOT_TUB_TYPE_LABELS = {
  inflatable: 'Inflatable hot tub',
  portable: 'Portable electric spa',
  builtIn: 'Built-in hot tub',
  swimSpa: 'Swim spa',
  custom: 'Custom setup',
} as const;

export type HotTubType = keyof typeof HOT_TUB_TYPE_LABELS;

/** Simple calendar conventions used for daily→period projections. */
export const DAYS_PER_MONTH_SIMPLE = 30;
export const DAYS_PER_YEAR_SIMPLE = 365;
export const DAYS_PER_YEAR_AVG = 365.2425;
export const AVG_DAYS_PER_MONTH = DAYS_PER_YEAR_AVG / 12;

export const CP_WATER_KJ = 4.186;
export const MAX_EQUIPMENT = 12;

export interface EquipmentRow {
  id: string;
  name: string;
  power: string;
  powerUnit: PowerUnit;
  hoursPerDay: string;
  daysPerMonth: string;
}

export interface HotTubInput {
  mode: CalcMode;
  currency: SupportedCurrency;
  // Basic
  power: string;
  powerUnit: PowerUnit;
  electricityRate: string;
  usage: string;
  usageUnit: UsageUnit;
  // Advanced specs
  hotTubType: HotTubType;
  volume: string;
  volumeUnit: VolumeUnit;
  initialTemp: string;
  targetTemp: string;
  ambientTemp: string;
  tempUnit: TempUnit;
  // Heater
  heaterPower: string;
  heaterPowerUnit: PowerUnit;
  heaterEfficiency: string;
  heaterHoursPerDay: string;
  heaterDaysPerMonth: string;
  heatingFrequency: HeatingFrequency;
  heatEventsPerMonth: string;
  includeWaterHeatUp: boolean;
  // Pump
  pumpPower: string;
  pumpPowerUnit: PowerUnit;
  pumpHoursPerDay: string;
  pumpDaysPerMonth: string;
  // Equipment
  equipment: EquipmentRow[];
  // Standby
  standbyMode: StandbyMode;
  standbyPower: string;
  standbyPowerUnit: PowerUnit;
  standbyKWhPerDay: string;
  includeStandby: boolean;
  // Rates
  rateMode: RateMode;
  peakRate: string;
  offPeakRate: string;
  peakPercent: string;
  fixedUtilityCharge: string;
  taxPercent: string;
  // Extra expenses (monthly)
  waterCostMonthly: string;
  chemicalCostMonthly: string;
  filterCostMonthly: string;
  otherCostMonthly: string;
  // Savings
  showSavings: boolean;
  currentMonthlyKWh: string;
  improvedMonthlyKWh: string;
  reductionPercent: string;
}

export interface PeriodEnergyCost {
  energyKWh: number;
  cost: number;
}

export interface HeatingBreakdown {
  deltaTC: number;
  thermalEnergyKWh: number;
  electricalEnergyKWh: number;
  heatingTimeHours: number | null;
  heatingCost: number;
  noHeatNeeded: boolean;
}

export interface HotTubResult {
  currency: SupportedCurrency;
  mode: CalcMode;
  powerKW: number;
  hoursPerDay: number;
  daily: PeriodEnergyCost;
  weekly: PeriodEnergyCost;
  monthly30: PeriodEnergyCost;
  monthlyAvg: PeriodEnergyCost;
  yearly365: PeriodEnergyCost;
  yearlyAvg: PeriodEnergyCost;
  heaterEnergyMonthlyKWh: number;
  pumpEnergyMonthlyKWh: number;
  equipmentEnergyMonthlyKWh: number;
  standbyEnergyMonthlyKWh: number;
  waterHeatUpKWh: number;
  totalEnergyMonthlyKWh: number;
  electricityCostMonthly: number;
  electricityCostYearly: number;
  additionalMonthly: number;
  totalOperatingMonthly: number;
  totalOperatingYearly: number;
  heating: HeatingBreakdown | null;
  chartPoints: { label: string; value: number }[];
  savings: {
    energySavedKWh: number;
    monthlySavings: number;
    yearlySavings: number;
    reductionPercent: number;
  } | null;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type HotTubFieldErrors = {
  form?: string;
  power?: string;
  electricityRate?: string;
  usage?: string;
  volume?: string;
  initialTemp?: string;
  targetTemp?: string;
  heaterPower?: string;
  heaterEfficiency?: string;
  heaterHoursPerDay?: string;
  pumpPower?: string;
  pumpHoursPerDay?: string;
  standbyPower?: string;
  standbyKWhPerDay?: string;
  peakRate?: string;
  offPeakRate?: string;
  peakPercent?: string;
  taxPercent?: string;
  currentMonthlyKWh?: string;
  improvedMonthlyKWh?: string;
  reductionPercent?: string;
  heatEventsPerMonth?: string;
  equipment?: Record<
    string,
    Partial<Record<'name' | 'power' | 'hoursPerDay' | 'daysPerMonth', string>>
  >;
};

let eqSeq = 0;

export function createEquipment(
  partial?: Partial<EquipmentRow>,
): EquipmentRow {
  eqSeq += 1;
  return {
    id: `ht-eq-${Date.now()}-${eqSeq}`,
    name: `Equipment ${eqSeq}`,
    power: '100',
    powerUnit: 'W',
    hoursPerDay: '1',
    daysPerMonth: '30',
    ...partial,
  };
}

export function createEmptyInput(): HotTubInput {
  eqSeq = 0;
  return {
    mode: 'basic',
    currency: DEFAULT_CURRENCY,
    power: '1000',
    powerUnit: 'W',
    electricityRate: '0.12',
    usage: '2',
    usageUnit: 'h-day',
    hotTubType: 'portable',
    volume: '1000',
    volumeUnit: 'L',
    initialTemp: '20',
    targetTemp: '38',
    ambientTemp: '15',
    tempUnit: 'C',
    heaterPower: '3',
    heaterPowerUnit: 'kW',
    heaterEfficiency: '95',
    heaterHoursPerDay: '2',
    heaterDaysPerMonth: '30',
    heatingFrequency: 'initial-only',
    heatEventsPerMonth: '1',
    includeWaterHeatUp: true,
    pumpPower: '200',
    pumpPowerUnit: 'W',
    pumpHoursPerDay: '8',
    pumpDaysPerMonth: '30',
    equipment: [],
    standbyMode: 'power',
    standbyPower: '50',
    standbyPowerUnit: 'W',
    standbyKWhPerDay: '1.2',
    includeStandby: true,
    rateMode: 'fixed',
    peakRate: '0.18',
    offPeakRate: '0.10',
    peakPercent: '40',
    fixedUtilityCharge: '0',
    taxPercent: '0',
    waterCostMonthly: '0',
    chemicalCostMonthly: '0',
    filterCostMonthly: '0',
    otherCostMonthly: '0',
    showSavings: false,
    currentMonthlyKWh: '300',
    improvedMonthlyKWh: '240',
    reductionPercent: '20',
  };
}

export function createBlankInput(): HotTubInput {
  return {
    ...createEmptyInput(),
    power: '',
    electricityRate: '',
    usage: '',
    volume: '',
    initialTemp: '',
    targetTemp: '',
    ambientTemp: '',
    heaterPower: '',
    heaterEfficiency: '',
    heaterHoursPerDay: '',
    pumpPower: '',
    pumpHoursPerDay: '',
    standbyPower: '',
    standbyKWhPerDay: '',
    equipment: [],
    currentMonthlyKWh: '',
    improvedMonthlyKWh: '',
    reductionPercent: '',
  };
}
