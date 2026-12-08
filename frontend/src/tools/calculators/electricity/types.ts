/**
 * Electricity Calculator — appliance energy use and tariff cost estimates.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type PowerUnit = 'W' | 'kW' | 'mW';

export type UsagePeriod =
  | 'hours-per-day'
  | 'minutes-per-day'
  | 'hours-per-week'
  | 'hours-per-month'
  | 'hours-per-year';

export type ApplianceId =
  | 'custom'
  | 'ac-hvac'
  | 'ac-window'
  | 'heater-home'
  | 'heater-portable'
  | 'humidifier'
  | 'dehumidifier'
  | 'fan'
  | 'led'
  | 'incandescent'
  | 'water-heater'
  | 'refrigerator'
  | 'range'
  | 'cooktop'
  | 'microwave'
  | 'dishwasher'
  | 'coffee'
  | 'toaster'
  | 'kettle'
  | 'cooker'
  | 'ev-charger'
  | 'television'
  | 'washer'
  | 'dryer'
  | 'iron'
  | 'hairdryer'
  | 'desktop'
  | 'laptop'
  | 'phone-charger'
  | 'water-pump';

export interface AppliancePreset {
  id: ApplianceId;
  label: string;
  group: 'home' | 'kitchen' | 'other';
  /** Inclusive reference range in watts (approximate). */
  minW: number;
  maxW: number;
  /** Sensible default within the range. */
  typicalW: number;
}

export interface ElectricityApplianceRow {
  id: string;
  applianceId: ApplianceId;
  customName: string;
  power: string;
  powerUnit: PowerUnit;
  usagePercent: string;
  usageAmount: string;
  usagePeriod: UsagePeriod;
  pricePerKwh: string;
}

export interface ElectricityInput {
  mode: 'basic' | 'multi';
  applianceId: ApplianceId;
  power: string;
  powerUnit: PowerUnit;
  usagePercent: string;
  usageAmount: string;
  usagePeriod: UsagePeriod;
  pricePerKwh: string;
  currency: SupportedCurrency;
  rows: ElectricityApplianceRow[];
}

export interface ElectricityCostBreakdown {
  applianceLabel: string;
  ratedPowerW: number;
  effectivePowerW: number;
  usagePercent: number;
  hoursPerDay: number;
  pricePerKwh: number;
  dailyKwh: number;
  weeklyKwh: number;
  monthlyKwh: number;
  annualKwh: number;
  dailyCost: number;
  weeklyCost: number;
  monthlyCost: number;
  annualCost: number;
  formulaText: string;
}

export interface ElectricityResult {
  mode: 'basic' | 'multi';
  currency: SupportedCurrency;
  items: ElectricityCostBreakdown[];
  totals: {
    dailyKwh: number;
    weeklyKwh: number;
    monthlyKwh: number;
    annualKwh: number;
    dailyCost: number;
    weeklyCost: number;
    monthlyCost: number;
    annualCost: number;
  };
  assumptionsNote: string;
  summaryText: string;
}

export interface ElectricityFieldErrors {
  form?: string;
  power?: string;
  usagePercent?: string;
  usageAmount?: string;
  pricePerKwh?: string;
  rows?: Record<string, string>;
}

export const DAYS_PER_MONTH = 30;
export const DAYS_PER_YEAR = 365;

export const MODEL_NOTE =
  'Estimates use effective power × time. Monthly uses a 30-day month; annual uses 365 days. Appliance wattages are approximate references—edit to match your device.';

export const DISCLAIMER =
  'Educational estimate only. Real bills depend on tariffs, demand charges, standby draw, efficiency, and actual duty cycles.';

export const GUIDANCE_NOTE =
  'Select a typical appliance or define your own, then enter power, capacity %, usage time, and your electricity price per kWh.';

export const EMPTY_RESULT_MESSAGE =
  'Enter power, usage, and tariff, then Calculate.';

export const APPLIANCE_PRESETS: readonly AppliancePreset[] = [
  { id: 'custom', label: 'Define your own', group: 'other', minW: 1, maxW: 100000, typicalW: 1000 },
  { id: 'ac-hvac', label: 'Air Conditioner (HVAC)', group: 'home', minW: 2500, maxW: 10000, typicalW: 5000 },
  { id: 'ac-window', label: 'Air Conditioner (Window Unit)', group: 'home', minW: 1500, maxW: 5000, typicalW: 2500 },
  { id: 'heater-home', label: 'Heater (Home)', group: 'home', minW: 5000, maxW: 20000, typicalW: 10000 },
  { id: 'heater-portable', label: 'Portable Heater', group: 'home', minW: 750, maxW: 2000, typicalW: 1500 },
  { id: 'humidifier', label: 'Humidifier', group: 'home', minW: 25, maxW: 350, typicalW: 100 },
  { id: 'dehumidifier', label: 'Dehumidifier', group: 'home', minW: 200, maxW: 750, typicalW: 400 },
  { id: 'fan', label: 'Fan (Ceiling, Table)', group: 'home', minW: 15, maxW: 200, typicalW: 75 },
  { id: 'led', label: 'LED Light Bulb', group: 'home', minW: 3, maxW: 25, typicalW: 10 },
  { id: 'incandescent', label: 'Incandescent Light Bulb', group: 'home', minW: 15, maxW: 200, typicalW: 60 },
  { id: 'water-heater', label: 'Electric Water Heater', group: 'home', minW: 3000, maxW: 6600, typicalW: 4500 },
  { id: 'refrigerator', label: 'Refrigerator', group: 'kitchen', minW: 500, maxW: 1000, typicalW: 750 },
  { id: 'range', label: 'Electric Range/Oven', group: 'kitchen', minW: 2000, maxW: 5000, typicalW: 3500 },
  { id: 'cooktop', label: 'Electric Cooktop/Stove', group: 'kitchen', minW: 750, maxW: 5000, typicalW: 2000 },
  { id: 'microwave', label: 'Microwave Oven', group: 'kitchen', minW: 750, maxW: 1500, typicalW: 1000 },
  { id: 'dishwasher', label: 'Dishwasher', group: 'kitchen', minW: 1200, maxW: 2000, typicalW: 1500 },
  { id: 'coffee', label: 'Coffee Maker', group: 'kitchen', minW: 600, maxW: 1200, typicalW: 900 },
  { id: 'toaster', label: 'Toaster', group: 'kitchen', minW: 750, maxW: 1500, typicalW: 1000 },
  { id: 'kettle', label: 'Electric Kettle', group: 'kitchen', minW: 1000, maxW: 2000, typicalW: 1500 },
  { id: 'cooker', label: 'Electric Cooker', group: 'kitchen', minW: 160, maxW: 1500, typicalW: 800 },
  { id: 'ev-charger', label: 'Electric Vehicle Charger', group: 'other', minW: 1500, maxW: 20000, typicalW: 7000 },
  { id: 'television', label: 'Television', group: 'other', minW: 25, maxW: 500, typicalW: 100 },
  { id: 'washer', label: 'Washing Machine', group: 'other', minW: 400, maxW: 1500, typicalW: 800 },
  { id: 'dryer', label: 'Clothes Dryer', group: 'other', minW: 1800, maxW: 5000, typicalW: 3000 },
  { id: 'iron', label: 'Clothes Iron', group: 'other', minW: 750, maxW: 2000, typicalW: 1200 },
  { id: 'hairdryer', label: 'Hair Dryer', group: 'other', minW: 750, maxW: 2000, typicalW: 1500 },
  { id: 'desktop', label: 'Desktop Computer', group: 'other', minW: 100, maxW: 250, typicalW: 150 },
  { id: 'laptop', label: 'Laptop Computer', group: 'other', minW: 35, maxW: 150, typicalW: 65 },
  { id: 'phone-charger', label: 'Smartphone Charger', group: 'other', minW: 5, maxW: 25, typicalW: 10 },
  { id: 'water-pump', label: 'Water Pump/Motor', group: 'other', minW: 750, maxW: 2000, typicalW: 1000 },
];

export const APPLIANCE_BY_ID: Record<ApplianceId, AppliancePreset> =
  Object.fromEntries(APPLIANCE_PRESETS.map((p) => [p.id, p])) as Record<
    ApplianceId,
    AppliancePreset
  >;

export const USAGE_PERIOD_LABEL: Record<UsagePeriod, string> = {
  'hours-per-day': 'Hours per day',
  'minutes-per-day': 'Minutes per day',
  'hours-per-week': 'Hours per week',
  'hours-per-month': 'Hours per month',
  'hours-per-year': 'Hours per year',
};

export const POWER_UNIT_LABEL: Record<PowerUnit, string> = {
  W: 'Watt (W)',
  kW: 'Kilowatt (kW)',
  mW: 'Milliwatt (mW)',
};

let rowSeq = 0;
export function nextRowId(): string {
  rowSeq += 1;
  return `row-${rowSeq}`;
}

export function createDefaultRow(
  partial?: Partial<ElectricityApplianceRow>,
): ElectricityApplianceRow {
  return {
    id: nextRowId(),
    applianceId: 'custom',
    customName: '',
    power: '1000',
    powerUnit: 'W',
    usagePercent: '100',
    usageAmount: '24',
    usagePeriod: 'hours-per-day',
    pricePerKwh: '0.15',
    ...partial,
  };
}

export function createDefaultInput(): ElectricityInput {
  return {
    mode: 'basic',
    applianceId: 'custom',
    power: '1000',
    powerUnit: 'W',
    usagePercent: '100',
    usageAmount: '24',
    usagePeriod: 'hours-per-day',
    pricePerKwh: '0.15',
    currency: DEFAULT_CURRENCY,
    rows: [createDefaultRow()],
  };
}

export function createBlankInput(): ElectricityInput {
  return {
    mode: 'basic',
    applianceId: 'custom',
    power: '',
    powerUnit: 'W',
    usagePercent: '100',
    usageAmount: '',
    usagePeriod: 'hours-per-day',
    pricePerKwh: '',
    currency: DEFAULT_CURRENCY,
    rows: [createDefaultRow({ power: '', usageAmount: '', pricePerKwh: '' })],
  };
}
