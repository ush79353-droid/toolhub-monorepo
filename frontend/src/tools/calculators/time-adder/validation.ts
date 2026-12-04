import {
  calculateTotalTime,
  type NormalizedTimeEntry,
} from './calculation';
import type {
  TimeAdderFieldErrors,
  TimeAdderInput,
  TimeAdderResult,
  TimeEntryDraft,
} from './types';
import { MAX_ENTRIES, MIN_ENTRIES, resizeEntries } from './types';

const MAX_HOURS = 1e9;

function parseEmptyableInt(
  raw: string,
  opts: {
    label: string;
    min: number;
    max: number;
    emptyAsZero: boolean;
  }
): { ok: true; value: number } | { ok: false; message: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (opts.emptyAsZero) return { ok: true, value: 0 };
    return { ok: false, message: `Enter ${opts.label}.` };
  }
  if (!/^-?\d+$/.test(t)) {
    return {
      ok: false,
      message: `Please enter a valid number of ${opts.label}.`,
    };
  }
  const n = Number(t);
  if (!Number.isInteger(n) || !Number.isFinite(n)) {
    return {
      ok: false,
      message: `Please enter a valid number of ${opts.label}.`,
    };
  }
  if (n < opts.min) {
    return {
      ok: false,
      message:
        opts.label === 'hours'
          ? 'Please enter a valid number of hours.'
          : `${opts.label[0]!.toUpperCase()}${opts.label.slice(1)} must be between ${opts.min} and ${opts.max}.`,
    };
  }
  if (n > opts.max) {
    return {
      ok: false,
      message:
        opts.label === 'hours'
          ? 'Please enter a valid number of hours.'
          : `${opts.label[0]!.toUpperCase()}${opts.label.slice(1)} must be between ${opts.min} and ${opts.max}.`,
    };
  }
  return { ok: true, value: n };
}

export function validateTimeEntry(
  draft: TimeEntryDraft,
  index: number
): { ok: true; entry: NormalizedTimeEntry } | { ok: false; message: string } {
  const label = `Time ${index + 1}`;
  const hours = parseEmptyableInt(draft.hours, {
    label: 'hours',
    min: 0,
    max: MAX_HOURS,
    emptyAsZero: true,
  });
  if (!hours.ok) {
    return {
      ok: false,
      message: hours.message.includes('hours')
        ? hours.message
        : `${label}: ${hours.message}`,
    };
  }

  const minutes = parseEmptyableInt(draft.minutes, {
    label: 'minutes',
    min: 0,
    max: 59,
    emptyAsZero: true,
  });
  if (!minutes.ok) {
    return {
      ok: false,
      message: minutes.message.includes('Minutes')
        ? minutes.message
        : `${label}: ${minutes.message}`,
    };
  }

  const seconds = parseEmptyableInt(draft.seconds, {
    label: 'seconds',
    min: 0,
    max: 59,
    emptyAsZero: true,
  });
  if (!seconds.ok) {
    return {
      ok: false,
      message: seconds.message.includes('Seconds')
        ? seconds.message
        : `${label}: ${seconds.message}`,
    };
  }

  return {
    ok: true,
    entry: {
      hours: hours.value,
      minutes: minutes.value,
      seconds: seconds.value,
    },
  };
}

export function validateTimeEntries(
  drafts: readonly TimeEntryDraft[]
): {
  errors: TimeAdderFieldErrors;
  entries: NormalizedTimeEntry[];
} {
  const errors: TimeAdderFieldErrors = {};
  const entries: NormalizedTimeEntry[] = [];
  drafts.forEach((draft, index) => {
    const parsed = validateTimeEntry(draft, index);
    if (!parsed.ok) {
      errors[`entry-${draft.id}`] = parsed.message;
      return;
    }
    entries.push(parsed.entry);
  });
  return { errors, entries };
}

export function evaluateTimeAdder(input: TimeAdderInput): {
  errors: TimeAdderFieldErrors;
  result: TimeAdderResult | null;
  normalizedEntries?: TimeEntryDraft[];
} {
  const errors: TimeAdderFieldErrors = {};

  const countRaw = input.numberOfEntries.trim();
  const countN = Number(countRaw);
  if (
    !countRaw ||
    !Number.isInteger(countN) ||
    countN < MIN_ENTRIES ||
    countN > MAX_ENTRIES
  ) {
    errors.numberOfEntries = `Select an integer from ${MIN_ENTRIES} to ${MAX_ENTRIES}.`;
  }

  const entries =
    !errors.numberOfEntries && countN !== input.entries.length
      ? resizeEntries(input.entries, countN)
      : input.entries;

  if (entries.length < MIN_ENTRIES || entries.length > MAX_ENTRIES) {
    errors.form = `Use between ${MIN_ENTRIES} and ${MAX_ENTRIES} time entries.`;
  }

  const validated = validateTimeEntries(entries);
  Object.assign(errors, validated.errors);

  const hasFieldError = Object.keys(errors).some(
    (k) => k !== 'form' && k !== 'numberOfEntries' && errors[k]
  );

  if (errors.form || errors.numberOfEntries || hasFieldError) {
    return {
      errors,
      result: null,
      normalizedEntries: entries !== input.entries ? entries : undefined,
    };
  }

  try {
    const result = calculateTotalTime(validated.entries);
    return {
      errors,
      result,
      normalizedEntries: entries !== input.entries ? entries : undefined,
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate the total time.' },
      result: null,
    };
  }
}
