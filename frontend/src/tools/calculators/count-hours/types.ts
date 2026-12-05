/**
 * Count Hours Calculator — sum 2–20 time values (hrs/min/sec) + optional Total Time.
 * Mixed units; decimals allowed; empty optional fields count as zero.
 */

export type TimeUnit = 'hours' | 'minutes' | 'seconds';

export const TIME_UNIT_OPTIONS: readonly {
  value: TimeUnit;
  label: string;
}[] = [
  { value: 'hours', label: 'hrs' },
  { value: 'minutes', label: 'min' },
  { value: 'seconds', label: 'sec' },
];

export const MIN_ENTRIES = 2;
export const MAX_ENTRIES = 20;
export const DEFAULT_ENTRIES = 2;

export const MODEL_NOTE =
  'Each Time n value converts to seconds (hrs×3600, min×60, sec×1), then all rows plus Total Time are summed. The formatted result is whole hours and minutes with remaining seconds. Empty fields count as zero.';

export const DISCLAIMER =
  'Duration adder only—not a timesheet, payroll system, or labor-law calculator.';

export interface TimeValueDraft {
  id: string;
  value: string;
  unit: TimeUnit;
}

export interface CountHoursInput {
  numberOfEntries: string;
  timeValues: TimeValueDraft[];
  additionalTime: TimeValueDraft;
}

export interface CountHoursResult {
  totalSeconds: number;
  totalHours: number;
  totalMinutes: number;
  hours: number;
  minutes: number;
  seconds: number;
  formattedResult: string;
  formattedCompact: string;
  entryLabels: string[];
  additionalLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type CountHoursFieldErrors = {
  form?: string;
  numberOfEntries?: string;
  additionalTime?: string;
} & Record<string, string | undefined>;

let entrySeq = 0;

export function createTimeValue(
  value = '',
  unit: TimeUnit = 'hours'
): TimeValueDraft {
  entrySeq += 1;
  return {
    id: `ch-${Date.now()}-${entrySeq}`,
    value,
    unit,
  };
}

export function resizeTimeValues(
  current: readonly TimeValueDraft[],
  count: number
): TimeValueDraft[] {
  const n = Math.max(MIN_ENTRIES, Math.min(MAX_ENTRIES, count));
  if (current.length === n) return current.map((e) => ({ ...e }));
  if (current.length > n) return current.slice(0, n).map((e) => ({ ...e }));
  const next = current.map((e) => ({ ...e }));
  while (next.length < n) next.push(createTimeValue());
  return next;
}

export function createEmptyInput(): CountHoursInput {
  return {
    numberOfEntries: String(DEFAULT_ENTRIES),
    timeValues: [createTimeValue(), createTimeValue()],
    additionalTime: createTimeValue('0', 'hours'),
  };
}

export function createBlankInput(): CountHoursInput {
  return {
    numberOfEntries: String(DEFAULT_ENTRIES),
    timeValues: [createTimeValue(), createTimeValue()],
    additionalTime: createTimeValue('0', 'hours'),
  };
}
