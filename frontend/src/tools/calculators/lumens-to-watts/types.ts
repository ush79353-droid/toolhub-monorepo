/**
 * Lumens to Watts Calculator — lm ↔ W via luminous efficacy.
 * Currency is denomination-only (no FX).
 */

import type { SupportedCurrency } from '@/tools/shared/currency';
import { DEFAULT_CURRENCY } from '@/tools/shared/currency';

export type CalculationMode =
  | 'lumens-to-watts'
  | 'watts-to-lumens'
  | 'calculate-efficacy';

export type BulbType =
  | 'incandescent'
  | 'halogen'
  | 'cfl'
  | 'fluorescent'
  | 'led'
  | 'high-efficiency-led'
  | 'custom';

export type FluxUnit = 'lm' | 'klm';

export const DAYS_PER_AVG_MONTH = 365.2425 / 12;
export const DAYS_PER_YEAR = 365;
export const LM_PER_KLM = 1000;
export const MAX_BULBS = 10_000;

export const MODE_LABELS: Record<CalculationMode, string> = {
  'lumens-to-watts': 'Lumens → Watts',
  'watts-to-lumens': 'Watts → Lumens',
  'calculate-efficacy': 'Calculate Efficacy',
};

export const BULB_TYPE_LABELS: Record<BulbType, string> = {
  incandescent: 'Incandescent',
  halogen: 'Halogen',
  cfl: 'CFL',
  fluorescent: 'Linear fluorescent',
  led: 'LED',
  'high-efficiency-led': 'High-efficiency LED',
  custom: 'Custom bulb',
};

/** Illustrative defaults only — not manufacturer claims. */
export const BULB_EFFICACY_PRESETS: Record<
  Exclude<BulbType, 'custom'>,
  number
> = {
  incandescent: 15,
  halogen: 20,
  cfl: 60,
  fluorescent: 80,
  led: 100,
  'high-efficiency-led': 150,
};

export const EFFICACY_RANGE_ROWS: readonly {
  label: string;
  range: string;
}[] = [
  { label: 'Traditional incandescent', range: '10–17 lm/W' },
  { label: 'Halogen', range: '12–25 lm/W' },
  { label: 'Compact fluorescent', range: '45–75 lm/W' },
  { label: 'Linear fluorescent', range: '60–110 lm/W' },
  { label: 'LED', range: '70–160 lm/W' },
  { label: 'High-efficiency LED', range: '130–200+ lm/W' },
];

export const COMPARISON_BULB_ORDER: readonly Exclude<BulbType, 'custom'>[] = [
  'incandescent',
  'halogen',
  'cfl',
  'fluorescent',
  'led',
  'high-efficiency-led',
];

export interface LumensWattsInput {
  mode: CalculationMode;
  bulbType: BulbType;
  efficacy: string;
  fluxUnit: FluxUnit;
  lumens: string;
  watts: string;
  showEnergy: boolean;
  bulbCount: string;
  dailyUsageHours: string;
  days: string;
  electricityRate: string;
  currency: SupportedCurrency;
  showSavings: boolean;
  savingsOldEfficacy: string;
  savingsNewEfficacy: string;
  savingsBrightness: string;
  savingsBulbCount: string;
  savingsHours: string;
  savingsRate: string;
  showComparison: boolean;
  comparisonBrightness: string;
}

export interface BulbPowerRow {
  bulbType: Exclude<BulbType, 'custom'>;
  label: string;
  efficacy: number;
  watts: number;
}

export interface LumensWattsBreakdown {
  lumens: number;
  watts: number;
  efficacy: number;
  totalPowerWatts: number;
  totalPowerKw: number;
  dailyEnergyKwh: number;
  monthlyEnergyKwh: number;
  annualEnergyKwh: number;
  dailyCost: number;
  monthlyCost: number;
  annualCost: number;
  comparisonTargetLumens: number;
  comparison: BulbPowerRow[];
  savings: {
    oldWatts: number;
    newWatts: number;
    powerSaved: number;
    savingsPercent: number;
    dailyEnergySavedKwh: number;
    monthlyEnergySavedKwh: number;
    annualEnergySavedKwh: number;
    dailyCostSaved: number;
    monthlyCostSaved: number;
    annualCostSaved: number;
  } | null;
  chartEfficacy: { label: string; value: number }[];
  chartPower: { label: string; value: number }[];
  chartEnergy: { label: string; value: number }[];
  chartAnnualCost: { label: string; value: number }[];
}

export interface LumensWattsResult {
  mode: CalculationMode;
  currency: SupportedCurrency;
  breakdown: LumensWattsBreakdown;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type LumensWattsFieldErrors = {
  form?: string;
  efficacy?: string;
  lumens?: string;
  watts?: string;
  bulbCount?: string;
  dailyUsageHours?: string;
  days?: string;
  electricityRate?: string;
  savingsOldEfficacy?: string;
  savingsNewEfficacy?: string;
  savingsBrightness?: string;
  savingsBulbCount?: string;
  savingsHours?: string;
  savingsRate?: string;
  comparisonBrightness?: string;
};

export function createEmptyInput(): LumensWattsInput {
  return {
    mode: 'lumens-to-watts',
    bulbType: 'led',
    efficacy: '100',
    fluxUnit: 'lm',
    lumens: '1000',
    watts: '10',
    showEnergy: false,
    bulbCount: '5',
    dailyUsageHours: '6',
    days: '30',
    electricityRate: '30',
    currency: DEFAULT_CURRENCY,
    showSavings: false,
    savingsOldEfficacy: '15',
    savingsNewEfficacy: '100',
    savingsBrightness: '900',
    savingsBulbCount: '1',
    savingsHours: '6',
    savingsRate: '30',
    showComparison: true,
    comparisonBrightness: '1000',
  };
}

export function createBlankInput(): LumensWattsInput {
  return {
    ...createEmptyInput(),
    efficacy: '',
    lumens: '',
    watts: '',
    bulbCount: '',
    dailyUsageHours: '',
    days: '',
    electricityRate: '',
    savingsOldEfficacy: '',
    savingsNewEfficacy: '',
    savingsBrightness: '',
    savingsBulbCount: '',
    savingsHours: '',
    savingsRate: '',
    comparisonBrightness: '',
  };
}
