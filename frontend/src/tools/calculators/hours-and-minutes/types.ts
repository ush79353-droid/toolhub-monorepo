/**
 * Hours and Minutes Calculator — sum N rows of hours + minutes (0–59).
 * Integer minutes internally; converter is independent of row state.
 */

export const MIN_ROWS = 1;
export const MAX_ROWS = 10;
export const DEFAULT_ROWS = 3;

export const ROW_COUNT_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

export const MODEL_NOTE =
  'Each row is (hours × 60) + minutes. Rows are summed as integer minutes, then normalized so remaining minutes are 0–59. Empty fields count as zero. Converter values are separate from the multi-row total.';

export const DISCLAIMER =
  'Educational duration adder only—not payroll, timesheet, or labor-law advice.';

export interface TimeEntry {
  id: string;
  hours: string;
  minutes: string;
}

export interface TimeTotal {
  totalMinutes: number;
  hours: number;
  minutes: number;
  decimalHours: number;
}

export type ConverterMode =
  | 'hours-to-minutes'
  | 'minutes-to-hours'
  | 'hm-to-decimal'
  | 'decimal-to-hm'
  | 'hours-to-seconds'
  | 'minutes-to-seconds';

export const CONVERTER_OPTIONS: readonly {
  value: ConverterMode;
  label: string;
}[] = [
  { value: 'hours-to-minutes', label: 'Hours → minutes' },
  { value: 'minutes-to-hours', label: 'Minutes → hours' },
  { value: 'hm-to-decimal', label: 'Hours + minutes → decimal hours' },
  { value: 'decimal-to-hm', label: 'Decimal hours → hours + minutes' },
  { value: 'hours-to-seconds', label: 'Hours → seconds' },
  { value: 'minutes-to-seconds', label: 'Minutes → seconds' },
];

export interface HoursAndMinutesInput {
  rowCount: number;
  entries: TimeEntry[];
  converterOpen: boolean;
  converterMode: ConverterMode;
  converterHours: string;
  converterMinutes: string;
  converterAmount: string;
}

export interface HoursAndMinutesResult {
  total: TimeTotal;
  totalLabel: string;
  entryLabels: string[];
  converterSummary: string | null;
  modelNote: string;
  disclaimer: string;
}

export type HoursAndMinutesFieldErrors = {
  form?: string;
  converter?: string;
} & Record<string, string | undefined>;

let entrySeq = 0;

export function createEntry(hours = '', minutes = ''): TimeEntry {
  entrySeq += 1;
  return {
    id: `hm-${Date.now()}-${entrySeq}`,
    hours,
    minutes,
  };
}

export function createEmptyInput(rows = DEFAULT_ROWS): HoursAndMinutesInput {
  const n = Math.min(MAX_ROWS, Math.max(MIN_ROWS, rows));
  return {
    rowCount: n,
    entries: Array.from({ length: n }, () => createEntry('', '')),
    converterOpen: false,
    converterMode: 'hm-to-decimal',
    converterHours: '2',
    converterMinutes: '30',
    converterAmount: '2.5',
  };
}

export function createBlankInput(): HoursAndMinutesInput {
  return createEmptyInput(DEFAULT_ROWS);
}

export function resizeEntries(
  entries: TimeEntry[],
  rowCount: number
): TimeEntry[] {
  const n = Math.min(MAX_ROWS, Math.max(MIN_ROWS, rowCount));
  if (entries.length === n) return entries;
  if (entries.length < n) {
    return [
      ...entries,
      ...Array.from({ length: n - entries.length }, () => createEntry('', '')),
    ];
  }
  return entries.slice(0, n);
}
