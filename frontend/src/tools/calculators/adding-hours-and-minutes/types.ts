/**
 * Adding Hours and Minutes Calculator — sum 1–20 duration rows (hours + minutes).
 * Integer total minutes; totals do not wrap at 24 hours. Optional per-row sign.
 */

export const MIN_ENTRIES = 1;
export const MAX_ENTRIES = 20;
export const DEFAULT_ENTRIES = 2;

export const MODEL_NOTE =
  'Each row is hours×60 + minutes (integer), optionally negated via the row sign. Rows are summed in total minutes, then normalized to hours and remaining minutes (0–59). Totals never wrap at 24 hours. Empty fields count as zero. Minutes above 59 are accepted and carried into hours.';

export const DISCLAIMER =
  'Duration adder only—not a live clock or schedule planner. It does not apply time zones or labor rules.';

export interface TimeEntryDraft {
  id: string;
  hours: string;
  minutes: string;
  /** +1 add, −1 subtract this row from the total. */
  sign: 1 | -1;
}

export interface AddingHoursMinutesInput {
  numberOfTimes: string;
  entries: TimeEntryDraft[];
}

export interface AddingHoursMinutesResult {
  totalMinutes: number;
  totalHoursWhole: number;
  remainingMinutes: number;
  isNegative: boolean;
  formattedTotal: string;
  formattedCompact: string;
  entriesCount: number;
  entryLabels: string[];
  modelNote: string;
  disclaimer: string;
}

export type AddingHoursMinutesFieldErrors = {
  form?: string;
  numberOfTimes?: string;
} & Record<string, string | undefined>;

let entrySeq = 0;

export function createEntry(
  hours = '',
  minutes = '',
  sign: 1 | -1 = 1
): TimeEntryDraft {
  entrySeq += 1;
  return {
    id: `ahm-${Date.now()}-${entrySeq}`,
    hours,
    minutes,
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

export function createEmptyInput(): AddingHoursMinutesInput {
  return {
    numberOfTimes: String(DEFAULT_ENTRIES),
    entries: [createEntry(), createEntry()],
  };
}

export function createBlankInput(): AddingHoursMinutesInput {
  return createEmptyInput();
}
