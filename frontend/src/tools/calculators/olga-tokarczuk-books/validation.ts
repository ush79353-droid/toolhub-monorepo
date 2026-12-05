import { isValidDate } from '@/tools/calculators/age/calculation';
import { recommendBooks } from './calculation';
import type {
  DurationUnit,
  OlgaFieldErrors,
  OlgaReadingResult,
  OlgaTokarczukInput,
} from './types';

export interface ValidatedOlgaInput {
  readingMode: OlgaTokarczukInput['readingMode'];
  startDate: string;
  totalDays: number;
  pagesPerMinute: number;
  hoursPerDay: number;
  sortOrder: OlgaTokarczukInput['sortOrder'];
}

function parsePositive(
  raw: string,
  allowDecimal: boolean
): { ok: true; value: number } | { ok: false; reason: 'empty' | 'invalid' | 'zero' } {
  const t = raw.trim();
  if (!t) return { ok: false, reason: 'empty' };
  const n = Number(t);
  if (!Number.isFinite(n)) return { ok: false, reason: 'invalid' };
  if (n <= 0) return { ok: false, reason: 'zero' };
  if (!allowDecimal && !Number.isInteger(n)) {
    return { ok: false, reason: 'invalid' };
  }
  return { ok: true, value: n };
}

export function durationToDays(
  amount: number,
  unit: DurationUnit
): number {
  return unit === 'weeks' ? amount * 7 : amount;
}

export function validateOlgaTokarczukInput(
  input: OlgaTokarczukInput
):
  | { ok: true; value: ValidatedOlgaInput }
  | { ok: false; errors: OlgaFieldErrors } {
  const errors: OlgaFieldErrors = {};

  if (!input.startDate.trim()) {
    errors.startDate = 'Please select a valid starting date.';
  } else if (!isValidDate(input.startDate.trim())) {
    errors.startDate = 'Please select a valid starting date.';
  }

  const duration = parsePositive(input.totalDuration, false);
  if (!duration.ok) {
    errors.totalDuration =
      duration.reason === 'empty'
        ? 'Please enter the total number of days.'
        : duration.reason === 'zero'
          ? 'Total time must be greater than zero.'
          : 'Please enter the total number of days.';
  }

  const ppm = parsePositive(input.pagesPerMinute, true);
  if (!ppm.ok) {
    errors.pagesPerMinute =
      ppm.reason === 'empty'
        ? 'Reading speed must be greater than zero.'
        : 'Reading speed must be greater than zero.';
  }

  const hours = parsePositive(input.hoursPerDay, true);
  if (!hours.ok) {
    errors.hoursPerDay = 'Please enter valid daily reading hours.';
  }

  if (Object.keys(errors).length > 0) {
    errors.form = 'Fix the highlighted fields to update recommendations.';
    return { ok: false, errors };
  }

  const totalDays = durationToDays(
    (duration as { ok: true; value: number }).value,
    input.durationUnit
  );

  return {
    ok: true,
    value: {
      readingMode: input.readingMode,
      startDate: input.startDate.trim(),
      totalDays,
      pagesPerMinute: (ppm as { ok: true; value: number }).value,
      hoursPerDay: (hours as { ok: true; value: number }).value,
      sortOrder: input.sortOrder,
    },
  };
}

export function evaluateOlgaTokarczuk(input: OlgaTokarczukInput): {
  errors: OlgaFieldErrors;
  result: OlgaReadingResult | null;
} {
  const validated = validateOlgaTokarczukInput(input);
  if (!validated.ok) {
    return { errors: validated.errors, result: null };
  }

  try {
    return {
      errors: {},
      result: recommendBooks(validated.value),
    };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}
