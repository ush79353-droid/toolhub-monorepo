/**
 * Electricity Cost – Single Usage — one session only (not recurring bills).
 * Currency is denomination-only (no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type PowerUnit = 'W' | 'kW' | 'MW';
export type TimeUnit = 's' | 'min' | 'h' | 'd';
export type EnergyUnit = 'Wh' | 'kWh' | 'MWh' | 'J' | 'kJ' | 'MJ';
export type TimeEntryMode = 'simple' | 'compound';

export type CalcMode =
  | 'cost'
  | 'power'
  | 'time'
  | 'rate'
  | 'energy-from-cost';

export const POWER_UNIT_LABELS: Record<PowerUnit, string> = {
  W: 'W',
  kW: 'kW',
  MW: 'MW',
};

export const TIME_UNIT_LABELS: Record<TimeUnit, string> = {
  s: 'Seconds',
  min: 'Minutes',
  h: 'Hours',
  d: 'Days',
};

export const ENERGY_UNIT_LABELS: Record<EnergyUnit, string> = {
  Wh: 'Wh',
  kWh: 'kWh',
  MWh: 'MWh',
  J: 'J',
  kJ: 'kJ',
  MJ: 'MJ',
};

export const MODE_LABELS: Record<CalcMode, string> = {
  cost: 'Calculate energy & cost',
  power: 'Find power from energy & time',
  time: 'Find time from energy & power',
  rate: 'Find rate from cost & energy',
  'energy-from-cost': 'Find energy from cost & rate',
};

export const APPLIANCE_PRESETS = [
  { name: 'Electric iron', watts: '1200' },
  { name: 'Microwave', watts: '1000' },
  { name: 'Hair dryer', watts: '1800' },
  { name: 'Electric kettle', watts: '2000' },
  { name: 'Vacuum cleaner', watts: '1400' },
  { name: 'Electric heater', watts: '1500' },
  { name: 'Air conditioner', watts: '1500' },
  { name: 'Television', watts: '100' },
  { name: 'Laptop charger', watts: '65' },
  { name: 'Desktop computer', watts: '200' },
  { name: 'Washing machine', watts: '500' },
  { name: 'LED bulb', watts: '10' },
  { name: 'Electric fan', watts: '75' },
  { name: 'Water pump', watts: '750' },
  { name: 'Custom appliance', watts: '100' },
] as const;

/** Hypothetical comparison durations (hours). */
export const COMPARISON_HOURS = [0.25, 0.5, 1, 2, 5] as const;

export interface SingleUsageInput {
  mode: CalcMode;
  currency: SupportedCurrency;
  power: string;
  powerUnit: PowerUnit;
  timeEntry: TimeEntryMode;
  duration: string;
  durationUnit: TimeUnit;
  hoursPart: string;
  minutesPart: string;
  energy: string;
  energyUnit: EnergyUnit;
  rate: string;
  cost: string;
  preset: string;
}

export interface ComparisonRow {
  label: string;
  hours: number;
  energyKWh: number;
  cost: number;
}

export interface SingleUsageResult {
  mode: CalcMode;
  currency: SupportedCurrency;
  powerWatts: number;
  durationHours: number;
  energyKWh: number;
  energyWh: number;
  energyKJ: number;
  ratePerKWh: number;
  totalCost: number;
  comparisons: ComparisonRow[];
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type SingleUsageFieldErrors = {
  power?: string;
  duration?: string;
  hoursPart?: string;
  minutesPart?: string;
  energy?: string;
  rate?: string;
  cost?: string;
  form?: string;
};

export function createEmptyInput(): SingleUsageInput {
  return {
    mode: 'cost',
    currency: 'PKR',
    power: '1500',
    powerUnit: 'W',
    timeEntry: 'simple',
    duration: '30',
    durationUnit: 'min',
    hoursPart: '0',
    minutesPart: '30',
    energy: '',
    energyUnit: 'kWh',
    rate: '50',
    cost: '',
    preset: '',
  };
}

export function createBlankInput(): SingleUsageInput {
  return {
    ...createEmptyInput(),
    power: '',
    duration: '',
    hoursPart: '',
    minutesPart: '',
    energy: '',
    rate: '',
    cost: '',
    preset: '',
  };
}
