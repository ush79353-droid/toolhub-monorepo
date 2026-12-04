import { compareCalendarDates, isValidDate } from '../age/calculation';
import { calculatePregnancyCountdown, normalizeDate } from './calculation';
import type {
  PregnancyCountdownFieldErrors,
  PregnancyCountdownInput,
  PregnancyCountdownResult,
} from './types';
import { localTodayIso } from './types';

export function validateDateField(
  raw: string,
  label: string,
  required: boolean
): { value: string | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    if (required) {
      return { value: null, error: `Please enter a valid ${label}.` };
    }
    return { value: null };
  }
  if (!isValidDate(trimmed)) {
    return { value: null, error: 'Please enter valid calendar dates.' };
  }
  return { value: trimmed };
}

export function evaluatePregnancyCountdown(
  input: PregnancyCountdownInput,
  asOfIso = localTodayIso()
): {
  errors: PregnancyCountdownFieldErrors;
  result: PregnancyCountdownResult | null;
} {
  const errors: PregnancyCountdownFieldErrors = {};
  const fromRaw = input.fromDate.trim();
  const toRaw = input.toDate.trim();

  if (!fromRaw && !toRaw) {
    errors.form =
      'Enter a last menstrual period (From) and/or an estimated due date (To).';
    return { errors, result: null };
  }

  const from = validateDateField(
    input.fromDate,
    'start date (last menstrual period)',
    false
  );
  if (fromRaw && from.error) errors.fromDate = from.error;

  const to = validateDateField(input.toDate, 'due date', false);
  if (toRaw && to.error) errors.toDate = to.error;

  if (fromRaw && !from.value) {
    return { errors, result: null };
  }
  if (toRaw && !to.value) {
    return { errors, result: null };
  }

  if (from.value && compareCalendarDates(from.value, asOfIso) > 0) {
    errors.fromDate =
      'The last menstrual period date cannot be in the future.';
    return { errors, result: null };
  }

  if (
    from.value &&
    to.value &&
    compareCalendarDates(to.value, from.value) <= 0
  ) {
    errors.toDate =
      'The estimated due date must be after the pregnancy start date.';
    return { errors, result: null };
  }

  if (!normalizeDate(asOfIso)) {
    errors.form = 'Unable to read today’s date.';
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculatePregnancyCountdown(
        from.value,
        to.value,
        asOfIso
      ),
    };
  } catch {
    errors.form = 'The selected dates are not supported.';
    return { errors, result: null };
  }
}
