/**
 * Appliance Wattage Calculator — multi-appliance kWh & cost estimates.
 * Currency is denomination-only (no FX). Max 10 appliances.
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type PowerUnit = 'W' | 'kW';

export interface ApplianceRow {
  id: string;
  name: string;
  power: string;
  powerUnit: PowerUnit;
  quantity: string;
  hoursPerDay: string;
  minutesPerDay: string;
  daysPerMonth: string;
  dutyCyclePercent: string;
  standbyWatts: string;
  useStandby: boolean;
}

export interface ApplianceWattageInput {
  appliances: ApplianceRow[];
  pricePerKWh: string;
  currency: SupportedCurrency;
  billingDays: string;
  fixedMonthlyCharges: string;
  showAdvanced: boolean;
}

export interface ApplianceEnergyResult {
  applianceId: string;
  name: string;
  powerWatts: number;
  quantity: number;
  hoursPerDay: number;
  daysPerMonth: number;
  dutyCyclePercent: number;
  runningWatts: number;
  dailyKWh: number;
  monthlyKWh: number;
  annualKWh: number;
  monthlyCost: number;
}

export interface ApplianceWattageResult {
  applianceResults: ApplianceEnergyResult[];
  totalRunningWatts: number;
  averageDailyKWh: number;
  monthlyKWh: number;
  annualKWh: number;
  monthlyEnergyCost: number;
  fixedMonthlyCharges: number;
  monthlyTotalCost: number;
  dailyEnergyCost: number;
  annualEnergyCost: number;
  highestConsumerId: string | null;
  highestConsumerName: string | null;
  activeCount: number;
  currency: SupportedCurrency;
  pricePerKWh: number;
  billingDays: number;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type ApplianceWattageFieldErrors = {
  pricePerKWh?: string;
  billingDays?: string;
  fixedMonthlyCharges?: string;
  form?: string;
  appliances?: Record<string, Partial<Record<keyof ApplianceRow, string>>>;
};

let applianceSeq = 0;

export function createApplianceRow(
  partial?: Partial<ApplianceRow>,
): ApplianceRow {
  applianceSeq += 1;
  return {
    id: `ap-${Date.now()}-${applianceSeq}`,
    name: 'Appliance',
    power: '100',
    powerUnit: 'W',
    quantity: '1',
    hoursPerDay: '5',
    minutesPerDay: '0',
    daysPerMonth: '30',
    dutyCyclePercent: '100',
    standbyWatts: '0',
    useStandby: false,
    ...partial,
  };
}

export function createEmptyInput(): ApplianceWattageInput {
  return {
    appliances: [
      createApplianceRow({
        name: 'Refrigerator',
        power: '150',
        hoursPerDay: '24',
        dutyCyclePercent: '40',
        daysPerMonth: '30',
      }),
    ],
    pricePerKWh: '0.12',
    currency: DEFAULT_CURRENCY,
    billingDays: '30',
    fixedMonthlyCharges: '0',
    showAdvanced: false,
  };
}

export function createBlankInput(): ApplianceWattageInput {
  return {
    appliances: [
      createApplianceRow({
        name: '',
        power: '',
        quantity: '',
        hoursPerDay: '',
        minutesPerDay: '',
        daysPerMonth: '',
        dutyCyclePercent: '',
        standbyWatts: '',
      }),
    ],
    pricePerKWh: '',
    currency: DEFAULT_CURRENCY,
    billingDays: '30',
    fixedMonthlyCharges: '',
    showAdvanced: false,
  };
}

export const MAX_APPLIANCES = 10;

/** Illustrative presets — not guaranteed ratings. */
export const POWER_PRESETS: readonly {
  name: string;
  watts: number;
}[] = [
  { name: 'LED Bulb', watts: 10 },
  { name: 'Laptop', watts: 65 },
  { name: 'Television', watts: 100 },
  { name: 'Ceiling Fan', watts: 75 },
  { name: 'Refrigerator', watts: 150 },
  { name: 'Microwave', watts: 1200 },
  { name: 'Washing Machine', watts: 500 },
  { name: 'Electric Iron', watts: 1200 },
  { name: 'Air Conditioner', watts: 1500 },
  { name: 'Electric Heater', watts: 1500 },
  { name: 'Hair Dryer', watts: 1500 },
  { name: 'Water Heater', watts: 2000 },
];
