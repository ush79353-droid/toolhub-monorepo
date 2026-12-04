import { calculateVacationCountdown, parseLocalDateTime } from './calculation';
import type {
  VacationCountdownFieldErrors,
  VacationCountdownInput,
  VacationCountdownResult,
} from './types';

export function evaluateVacationCountdown(input: VacationCountdownInput): {
  errors: VacationCountdownFieldErrors;
  result: VacationCountdownResult | null;
} {
  const errors: VacationCountdownFieldErrors = {};
  const fromRaw = input.fromIsoLocal.trim();
  const toRaw = input.toIsoLocal.trim();

  if (!fromRaw && !toRaw) {
    return { errors: {}, result: null };
  }

  if (!fromRaw) {
    errors.fromIsoLocal = 'Please select a starting date and time.';
  } else if (parseLocalDateTime(fromRaw) == null) {
    errors.fromIsoLocal = 'Please enter a valid date and time.';
  }

  if (!toRaw) {
    errors.toIsoLocal = 'Please select your vacation date and time.';
  } else if (parseLocalDateTime(toRaw) == null) {
    errors.toIsoLocal = 'Please enter a valid date and time.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const fromMs = parseLocalDateTime(fromRaw)!;
  const toMs = parseLocalDateTime(toRaw)!;
  return { errors, result: calculateVacationCountdown(fromMs, toMs) };
}
