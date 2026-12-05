/**
 * 30 Min Calculator — add multiple duration entries (value + unit).
 * Internally normalized to integer seconds. Totals do not wrap at 24 hours.
 */

export type TimeUnit = 'seconds' | 'minutes' | 'hours' | 'days';

export const TIME_UNIT_OPTIONS: readonly {
  value: TimeUnit;
  label: string;
}[] = [
  { value: 'seconds', label: 'sec' },
  { value: 'minutes', label: 'min' },
  { value: 'hours', label: 'hr' },
  { value: 'days', label: 'day' },
];

export const MIN_ENTRIES = 2;
export const MAX_ENTRIES = 20;

export const MODEL_NOTE =
  'Each entry is converted to integer seconds (sec×1, min×60, hr×3600, day×86400, rounded), then summed. The total is formatted as days/hours/minutes/seconds without wrapping at 24 hours.';

export const DISCLAIMER =
  'Duration adder only—not a live clock or schedule planner. It does not apply time zones or labor rules.';

export interface TimeEntryDraft {
  id: string;
  value: string;
  unit: TimeUnit;
}

export interface ThirtyMinInput {
  numberOfTimes: string;
  entries: TimeEntryDraft[];
}

export interface ThirtyMinResult {
  totalSeconds: number;
  totalMinutes: number;
  totalHours: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  formattedResult: string;
  entriesCount: number;
  entryLabels: string[];
  modelNote: string;
  disclaimer: string;
}

export type ThirtyMinFieldErrors = {
  form?: string;
  numberOfTimes?: string;
} & Record<string, string | undefined>;

let entrySeq = 0;

export function createEntry(
  value = '0',
  unit: TimeUnit = 'minutes'
): TimeEntryDraft {
  entrySeq += 1;
  return {
    id: `tm-${Date.now()}-${entrySeq}`,
    value,
    unit,
  };
}

export function resizeEntries(
  current: readonly TimeEntryDraft[],
  count: number
): TimeEntryDraft[] {
  const n = Math.max(MIN_ENTRIES, Math.min(MAX_ENTRIES, count));
  if (current.length === n) return [...current];
  if (current.length > n) return current.slice(0, n).map((e) => ({ ...e }));
  const next = current.map((e) => ({ ...e }));
  while (next.length < n) next.push(createEntry('0', 'minutes'));
  return next;
}

export function createEmptyInput(): ThirtyMinInput {
  return {
    numberOfTimes: '2',
    entries: [createEntry('0', 'minutes'), createEntry('0', 'minutes')],
  };
}

export function createBlankInput(): ThirtyMinInput {
  return createEmptyInput();
}
