/**
 * Add Minutes Calculator — sum/subtract up to 20 duration entries (value + unit).
 * Integer seconds base; result unit selectable. Totals do not wrap at 24 hours.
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

export const RESULT_UNIT_OPTIONS = TIME_UNIT_OPTIONS;

export const MIN_ENTRIES = 2;
export const MAX_ENTRIES = 20;
export const DEFAULT_ENTRIES = 2;

export const MODEL_NOTE =
  'Each entry is converted to integer seconds (sec×1, min×60, hr×3600, day×86400, rounded), optionally negated via the row sign, then summed. The total is converted to the selected result unit for display only—intermediates stay in integer seconds. Totals never wrap at 24 hours.';

export const DISCLAIMER =
  'Duration adder only—not a live clock or schedule planner. It does not apply time zones or labor rules.';

export interface TimeEntryDraft {
  id: string;
  value: string;
  unit: TimeUnit;
  /** +1 add, −1 subtract this row. */
  sign: 1 | -1;
}

export interface AddMinutesInput {
  entries: TimeEntryDraft[];
  resultUnit: TimeUnit;
}

export interface AddMinutesResult {
  totalSeconds: number;
  totalValue: number;
  resultUnit: TimeUnit;
  formattedResult: string;
  isNegative: boolean;
  entriesCount: number;
  entryLabels: string[];
  modelNote: string;
  disclaimer: string;
}

export type AddMinutesFieldErrors = {
  form?: string;
} & Record<string, string | undefined>;

let entrySeq = 0;

export function createEntry(
  value = '',
  unit: TimeUnit = 'minutes',
  sign: 1 | -1 = 1
): TimeEntryDraft {
  entrySeq += 1;
  return {
    id: `am-${Date.now()}-${entrySeq}`,
    value,
    unit,
    sign,
  };
}

export function resizeEntries(
  current: readonly TimeEntryDraft[],
  count: number
): TimeEntryDraft[] {
  const n = Math.max(MIN_ENTRIES, Math.min(MAX_ENTRIES, count));
  if (current.length === n) return current.map((e) => ({ ...e }));
  if (current.length > n) return current.slice(0, n).map((e) => ({ ...e }));
  const next = current.map((e) => ({ ...e }));
  while (next.length < n) next.push(createEntry());
  return next;
}

/** Append one empty row when the last row is filled and under the max. */
export function maybeGrowEntries(
  entries: readonly TimeEntryDraft[]
): TimeEntryDraft[] {
  if (entries.length >= MAX_ENTRIES) return entries.map((e) => ({ ...e }));
  const last = entries[entries.length - 1];
  if (!last || last.value.trim() === '') {
    return entries.map((e) => ({ ...e }));
  }
  return [...entries.map((e) => ({ ...e })), createEntry()];
}

export function createEmptyInput(): AddMinutesInput {
  return {
    entries: [createEntry(), createEntry()],
    resultUnit: 'minutes',
  };
}

export function createBlankInput(): AddMinutesInput {
  return createEmptyInput();
}
