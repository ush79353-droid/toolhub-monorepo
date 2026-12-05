/**
 * Takt Time Calculator — available time ÷ demand (simple / batch / weekly).
 */

export type TaktMode = 'simple' | 'batch' | 'weekly';

export type TimeUnit = 'seconds' | 'minutes' | 'hours' | 'days';

export type DemandUnit = 'units' | 'items' | 'products' | 'pieces';

export const TIME_UNITS: readonly { value: TimeUnit; label: string }[] = [
  { value: 'seconds', label: 'seconds' },
  { value: 'minutes', label: 'minutes' },
  { value: 'hours', label: 'hours' },
  { value: 'days', label: 'days' },
];

export const DEMAND_UNITS: readonly { value: DemandUnit; label: string }[] = [
  { value: 'units', label: 'units' },
  { value: 'items', label: 'items' },
  { value: 'products', label: 'products' },
  { value: 'pieces', label: 'pieces' },
];

export const MODEL_NOTE =
  'Takt time = available productive time ÷ consumer demand for the same period. Internally converted to seconds. Cycle time (actual) should be ≤ takt time to meet demand. Batch mode also reports time per batch (ceil batch count). Weekly mode uses (daily hours − break) × working days.';

export const DISCLAIMER =
  'Planning estimate only. Exclude planned breaks and non-production time from available hours. Not a guarantee of capacity, staffing, or delivery performance.';

export const GUIDANCE_NOTE =
  'Choose a mode, enter available production time and consumer demand (plus batch size or weekly schedule when needed), then review takt time per unit.';

export interface TaktTimeInput {
  mode: TaktMode;
  availableTime: string;
  timeUnit: TimeUnit;
  demand: string;
  demandUnit: DemandUnit;
  batchSize: string;
  dailyHours: string;
  breakHours: string;
  workingDays: string;
  weeklyDemand: string;
}

export interface TaktTimeResult {
  mode: TaktMode;
  availableSeconds: number;
  demand: number;
  demandUnit: DemandUnit;
  taktSecondsPerUnit: number;
  displayValue: number;
  displayUnit: TimeUnit;
  displayLabel: string;
  formulaText: string;
  batchSize: number | null;
  batchesRequiredExact: number | null;
  batchesRequiredCeil: number | null;
  taktSecondsPerBatch: number | null;
  dailyHours: number | null;
  breakHours: number | null;
  workingDays: number | null;
  weeklyAvailableHours: number | null;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type TaktFieldErrors = {
  form?: string;
  availableTime?: string;
  demand?: string;
  batchSize?: string;
  dailyHours?: string;
  breakHours?: string;
  workingDays?: string;
  weeklyDemand?: string;
};

/** Donut-shop fixture: 3 h / 500 → 21.6 s/unit. */
export function createEmptyInput(): TaktTimeInput {
  return {
    mode: 'simple',
    availableTime: '3',
    timeUnit: 'hours',
    demand: '500',
    demandUnit: 'units',
    batchSize: '50',
    dailyHours: '8',
    breakHours: '1',
    workingDays: '5',
    weeklyDemand: '1000',
  };
}

export function createBlankInput(): TaktTimeInput {
  return {
    mode: 'simple',
    availableTime: '',
    timeUnit: 'hours',
    demand: '',
    demandUnit: 'units',
    batchSize: '',
    dailyHours: '',
    breakHours: '',
    workingDays: '',
    weeklyDemand: '',
  };
}
