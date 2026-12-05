/**
 * Time Adder Calculator — sum 2–20 HMS duration rows.
 * Internally totalled in seconds; never wraps at 24 hours.
 */

export const MIN_ENTRIES = 2;
export const MAX_ENTRIES = 20;
export const DEFAULT_ENTRIES = 2;

export const MODEL_NOTE =
  'Each Time n converts to seconds (H×3600 + M×60 + S), then all rows are summed. Minutes and seconds on each row must be 0–59; the total may exceed 24 hours (accumulated duration, not clock time). Empty fields count as zero.';

export const DISCLAIMER =
  'Duration adder only—not a timesheet, payroll system, or live clock.';

export interface TimeEntryDraft {
  id: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export interface TimeAdderInput {
  numberOfEntries: string;
  entries: TimeEntryDraft[];
}

export interface TimeAdderResult {
  totalSeconds: number;
  hours: number;
  minutes: number;
  seconds: number;
  formattedResult: string;
  formattedCompact: string;
  entryLabels: string[];
  modelNote: string;
  disclaimer: string;
}

export type TimeAdderFieldErrors = {
  form?: string;
  numberOfEntries?: string;
} & Record<string, string | undefined>;

let entrySeq = 0;

export function createEntry(
  hours = '',
  minutes = '',
  seconds = ''
): TimeEntryDraft {
  entrySeq += 1;
  return {
    id: `ta-${Date.now()}-${entrySeq}`,
    hours,
    minutes,
    seconds,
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

export function createEmptyInput(): TimeAdderInput {
  return {
    numberOfEntries: String(DEFAULT_ENTRIES),
    entries: [createEntry(), createEntry()],
  };
}

/** Clear values but keep the selected entry count. */
export function createClearedInput(entryCount: number): TimeAdderInput {
  const n = Math.max(MIN_ENTRIES, Math.min(MAX_ENTRIES, entryCount));
  return {
    numberOfEntries: String(n),
    entries: Array.from({ length: n }, () => createEntry()),
  };
}

export function createBlankInput(): TimeAdderInput {
  return createEmptyInput();
}
