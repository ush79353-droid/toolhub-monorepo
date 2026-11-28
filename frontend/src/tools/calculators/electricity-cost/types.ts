/**
 * Electricity Cost Calculator — kWh & bill estimates.
 * Currency is denomination-only (no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';

export type PowerUnit = 'W' | 'kW' | 'MW';
export type EnergyUnit = 'Wh' | 'kWh' | 'MWh';
export type TimeUnit = 'min' | 'h' | 'd' | 'w' | 'mo' | 'y';

export type CalcMode =
  | 'cost'
  | 'power'
  | 'time'
  | 'rate'
  | 'energy'
  | 'multi';

export type TariffType = 'flat' | 'tiered' | 'tou';

export const POWER_UNIT_LABELS: Record<PowerUnit, string> = {
  W: 'W',
  kW: 'kW',
  MW: 'MW',
};

export const ENERGY_UNIT_LABELS: Record<EnergyUnit, string> = {
  Wh: 'Wh',
  kWh: 'kWh',
  MWh: 'MWh',
};

export const TIME_UNIT_LABELS: Record<TimeUnit, string> = {
  min: 'Minutes',
  h: 'Hours',
  d: 'Days',
  w: 'Weeks',
  mo: 'Months (30 d)',
  y: 'Years (365 d)',
};

export const MODE_LABELS: Record<CalcMode, string> = {
  cost: 'Calculate cost & energy',
  power: 'Find power from cost',
  time: 'Find usage time from cost',
  rate: 'Find rate from cost & energy',
  energy: 'Find energy from cost & rate',
  multi: 'Multiple appliances',
};

export const TARIFF_LABELS: Record<TariffType, string> = {
  flat: 'Flat rate',
  tiered: 'Tiered (marginal)',
  tou: 'Time-of-use (peak / off-peak)',
};

export const APPLIANCE_PRESETS = [
  { name: 'Air conditioner', watts: '1500' },
  { name: 'Refrigerator', watts: '150' },
  { name: 'Television', watts: '100' },
  { name: 'Laptop', watts: '60' },
  { name: 'Desktop computer', watts: '200' },
  { name: 'Electric fan', watts: '75' },
  { name: 'Washing machine', watts: '500' },
  { name: 'Microwave', watts: '1000' },
  { name: 'Electric heater', watts: '1500' },
  { name: 'Water pump', watts: '750' },
  { name: 'LED bulb', watts: '10' },
  { name: 'Electric iron', watts: '1000' },
] as const;

export const MAX_APPLIANCES = 12;
export const MAX_TIERS = 6;

/** Explicit calendar assumptions for mo/y → hours. */
export const HOURS_PER_DAY = 24;
export const DAYS_PER_WEEK = 7;
export const DAYS_PER_MONTH_ASSUMPTION = 30;
export const DAYS_PER_YEAR_ASSUMPTION = 365;

export interface TariffTierDraft {
  id: string;
  upToKWh: string; // empty = open-ended
  rate: string;
}

export interface ApplianceDraft {
  id: string;
  name: string;
  power: string;
  powerUnit: PowerUnit;
  quantity: string;
  hoursPerDay: string;
  daysPerWeek: string;
  useStandby: boolean;
  standbyWatts: string;
  standbyHoursPerDay: string;
}

export interface ElectricityCostInput {
  mode: CalcMode;
  currency: SupportedCurrency;
  power: string;
  powerUnit: PowerUnit;
  rate: string;
  usageTime: string;
  timeUnit: TimeUnit;
  energy: string;
  energyUnit: EnergyUnit;
  cost: string;
  /** Schedule (for daily/weekly/monthly/yearly projections). */
  showSchedule: boolean;
  hoursPerDay: string;
  daysPerWeek: string;
  billingDays: string;
  weeksPerMonth: string;
  billStart: string;
  billEnd: string;
  tariffType: TariffType;
  showTariffAdvanced: boolean;
  tiers: TariffTierDraft[];
  peakHours: string;
  offPeakHours: string;
  peakRate: string;
  offPeakRate: string;
  showCharges: boolean;
  fixedCharge: string;
  taxPercent: string;
  fuelAdjustment: string;
  surcharge: string;
  discount: string;
  appliances: ApplianceDraft[];
}

export interface TierBreakdownRow {
  label: string;
  kWh: number;
  rate: number;
  cost: number;
}

export interface ApplianceLineResult {
  id: string;
  name: string;
  powerWatts: number;
  quantity: number;
  energyKWh: number;
  cost: number;
  standbyKWh: number;
}

export interface ChartPoint {
  label: string;
  value: number;
}

export interface ElectricityCostResult {
  mode: CalcMode;
  currency: SupportedCurrency;
  powerWatts: number;
  usageHours: number;
  energyKWh: number;
  ratePerKWh: number;
  energyCost: number;
  hourlyCost: number;
  dailyCost: number;
  weeklyCost: number;
  monthlyCost: number;
  annualCost: number;
  fixedCharge: number;
  taxAmount: number;
  fuelAdjustment: number;
  surcharge: number;
  discount: number;
  totalBill: number;
  tierBreakdown: TierBreakdownRow[];
  appliances: ApplianceLineResult[];
  applianceCount: number;
  energyChart: ChartPoint[];
  costChart: ChartPoint[];
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type ElectricityCostFieldErrors = {
  power?: string;
  rate?: string;
  usageTime?: string;
  energy?: string;
  cost?: string;
  hoursPerDay?: string;
  daysPerWeek?: string;
  billingDays?: string;
  weeksPerMonth?: string;
  billStart?: string;
  billEnd?: string;
  peakHours?: string;
  offPeakHours?: string;
  peakRate?: string;
  offPeakRate?: string;
  fixedCharge?: string;
  taxPercent?: string;
  fuelAdjustment?: string;
  surcharge?: string;
  discount?: string;
  form?: string;
  tiers?: string;
  appliances?: Record<string, string>;
};

let seq = 0;

export function createTier(
  partial?: Partial<TariffTierDraft>,
): TariffTierDraft {
  seq += 1;
  return {
    id: `tier-${Date.now()}-${seq}`,
    upToKWh: '',
    rate: '20',
    ...partial,
  };
}

export function createAppliance(
  partial?: Partial<ApplianceDraft>,
): ApplianceDraft {
  seq += 1;
  return {
    id: `app-${Date.now()}-${seq}`,
    name: 'Appliance',
    power: '100',
    powerUnit: 'W',
    quantity: '1',
    hoursPerDay: '5',
    daysPerWeek: '7',
    useStandby: false,
    standbyWatts: '0',
    standbyHoursPerDay: '0',
    ...partial,
  };
}

export function createEmptyInput(): ElectricityCostInput {
  return {
    mode: 'cost',
    currency: 'PKR',
    power: '100',
    powerUnit: 'W',
    rate: '50',
    usageTime: '10',
    timeUnit: 'h',
    energy: '',
    energyUnit: 'kWh',
    cost: '',
    showSchedule: false,
    hoursPerDay: '5',
    daysPerWeek: '7',
    billingDays: '30',
    weeksPerMonth: '4.345',
    billStart: '',
    billEnd: '',
    tariffType: 'flat',
    showTariffAdvanced: false,
    tiers: [
      createTier({ upToKWh: '100', rate: '20' }),
      createTier({ upToKWh: '200', rate: '30' }),
      createTier({ upToKWh: '', rate: '40' }),
    ],
    peakHours: '4',
    offPeakHours: '6',
    peakRate: '60',
    offPeakRate: '40',
    showCharges: false,
    fixedCharge: '0',
    taxPercent: '0',
    fuelAdjustment: '0',
    surcharge: '0',
    discount: '0',
    appliances: [
      createAppliance({
        name: 'LED bulb',
        power: '10',
        hoursPerDay: '8',
        daysPerWeek: '7',
      }),
    ],
  };
}

export function createBlankInput(): ElectricityCostInput {
  const base = createEmptyInput();
  return {
    ...base,
    power: '',
    rate: '',
    usageTime: '',
    energy: '',
    cost: '',
    hoursPerDay: '',
    daysPerWeek: '',
    billingDays: '',
    appliances: [createAppliance({ name: '', power: '', hoursPerDay: '', daysPerWeek: '' })],
  };
}
