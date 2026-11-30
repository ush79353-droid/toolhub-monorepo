/**
 * Microwave Wattage Converter — scale cooking time by output power ratio.
 */

export type ConversionMode =
  | 'convert-time'
  | 'required-wattage'
  | 'original-time';

export type WattagePreset =
  | '500'
  | '600'
  | '700'
  | '750'
  | '800'
  | '850'
  | '900'
  | '1000'
  | '1100'
  | '1200'
  | '1300'
  | '1500'
  | 'custom';

export type TimeEntryMode = 'min-sec' | 'total-seconds' | 'decimal-minutes' | 'mmss';

export const MIN_WATTAGE = 100;
export const MAX_WATTAGE = 3000;

export const WATTAGE_PRESETS: readonly number[] = [
  500, 600, 700, 750, 800, 850, 900, 1000, 1100, 1200, 1300, 1500,
];

export const COMPARISON_WATTAGES: readonly number[] = [
  500, 600, 700, 800, 900, 1000, 1100, 1200, 1500,
];

export const WATTAGE_CLASS_LABELS: Record<number, string> = {
  500: 'Low power',
  600: 'Low power',
  700: 'Lower-medium power',
  750: 'Lower-medium power',
  800: 'Medium power',
  850: 'Medium power',
  900: 'Medium-high power',
  1000: 'Common higher-output',
  1100: 'Higher output',
  1200: 'Higher output',
  1300: 'High output',
  1500: 'High output',
};

export const MODE_LABELS: Record<ConversionMode, string> = {
  'convert-time': 'Convert cooking time',
  'required-wattage': 'Required wattage',
  'original-time': 'Original cooking time',
};

export const TIME_ENTRY_LABELS: Record<TimeEntryMode, string> = {
  'min-sec': 'Minutes + seconds',
  'total-seconds': 'Total seconds',
  'decimal-minutes': 'Decimal minutes',
  mmss: 'mm:ss',
};

export interface MicrowaveWattageInput {
  mode: ConversionMode;
  originalPreset: WattagePreset;
  originalCustom: string;
  targetPreset: WattagePreset;
  targetCustom: string;
  timeEntry: TimeEntryMode;
  minutes: string;
  seconds: string;
  totalSeconds: string;
  decimalMinutes: string;
  mmss: string;
  desiredMinutes: string;
  desiredSeconds: string;
  desiredTotalSeconds: string;
}

export interface WattageComparisonRow {
  wattage: number;
  timeSeconds: number;
  label: string;
}

export interface MicrowaveWattageBreakdown {
  originalWattage: number;
  targetWattage: number;
  originalTimeSeconds: number;
  adjustedTimeSeconds: number;
  adjustedTimeRoundedSeconds: number;
  timeDifferenceSeconds: number;
  percentageChange: number;
  differenceLabel: string;
  comparison: WattageComparisonRow[];
  chartWattageTime: { label: string; value: number }[];
  chartOriginalVsAdjusted: { label: string; value: number }[];
  requiredWattage: number | null;
}

export interface MicrowaveWattageResult {
  mode: ConversionMode;
  breakdown: MicrowaveWattageBreakdown;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type MicrowaveFieldErrors = {
  form?: string;
  originalWattage?: string;
  targetWattage?: string;
  minutes?: string;
  seconds?: string;
  totalSeconds?: string;
  decimalMinutes?: string;
  mmss?: string;
  desiredMinutes?: string;
  desiredSeconds?: string;
  desiredTotalSeconds?: string;
};

export function createEmptyInput(): MicrowaveWattageInput {
  return {
    mode: 'convert-time',
    originalPreset: '1000',
    originalCustom: '',
    targetPreset: '800',
    targetCustom: '',
    timeEntry: 'min-sec',
    minutes: '4',
    seconds: '30',
    totalSeconds: '270',
    decimalMinutes: '4.5',
    mmss: '04:30',
    desiredMinutes: '3',
    desiredSeconds: '45',
    desiredTotalSeconds: '225',
  };
}

export function createBlankInput(): MicrowaveWattageInput {
  return {
    ...createEmptyInput(),
    originalCustom: '',
    targetCustom: '',
    minutes: '',
    seconds: '',
    totalSeconds: '',
    decimalMinutes: '',
    mmss: '',
    desiredMinutes: '',
    desiredSeconds: '',
    desiredTotalSeconds: '',
  };
}
