import {
  calculateDaysUntilFall,
  nextAutumnalEquinoxMs,
  normalizeDate,
  parseLocalDateTime,
  resolveFromMs,
  toDatetimeLocalValue,
} from './calculation';
import type {
  DaysUntilFallFieldErrors,
  DaysUntilFallInput,
  DaysUntilFallResult,
} from './types';

export function withAutoEquinox(
  input: DaysUntilFallInput,
  nowMs = Date.now()
): DaysUntilFallInput {
  if (!input.equinoxAuto) return input;
  const fromIso = normalizeDate(input.fromDate);
  if (!fromIso) return input;
  const fromMs = resolveFromMs(fromIso, nowMs, input.fromFollowsNow);
  if (fromMs == null) return input;
  const equinoxMs = nextAutumnalEquinoxMs(fromMs, input.hemisphere);
  return {
    ...input,
    equinoxIsoLocal: toDatetimeLocalValue(equinoxMs),
  };
}

export function evaluateDaysUntilFall(
  input: DaysUntilFallInput,
  nowMs = Date.now()
): {
  errors: DaysUntilFallFieldErrors;
  result: DaysUntilFallResult | null;
  resolvedInput: DaysUntilFallInput;
} {
  const resolved = withAutoEquinox(input, nowMs);
  const errors: DaysUntilFallFieldErrors = {};
  const fromIso = normalizeDate(resolved.fromDate);

  if (!resolved.fromDate.trim()) {
    errors.fromDate = 'Enter a From date.';
  } else if (!fromIso) {
    errors.fromDate = 'Enter a valid From date.';
  }

  if (
    resolved.hemisphere !== 'northern' &&
    resolved.hemisphere !== 'southern'
  ) {
    errors.hemisphere = 'Select a hemisphere.';
  }

  if (!resolved.equinoxIsoLocal.trim()) {
    errors.equinoxIsoLocal = 'Autumnal equinox date is required.';
  } else if (parseLocalDateTime(resolved.equinoxIsoLocal) == null) {
    errors.equinoxIsoLocal = 'Enter a valid autumnal equinox date and time.';
  }

  if (Object.keys(errors).length > 0 || !fromIso) {
    return { errors, result: null, resolvedInput: resolved };
  }

  const fromMs = resolveFromMs(fromIso, nowMs, resolved.fromFollowsNow);
  const equinoxMs = parseLocalDateTime(resolved.equinoxIsoLocal);
  if (fromMs == null || equinoxMs == null) {
    return {
      errors: { form: 'Could not calculate days until fall.' },
      result: null,
      resolvedInput: resolved,
    };
  }

  // Auto mode always targets the next equinox after From (never negative).
  let targetMs = equinoxMs;
  if (resolved.equinoxAuto && targetMs <= fromMs) {
    targetMs = nextAutumnalEquinoxMs(fromMs, resolved.hemisphere);
  }

  try {
    return {
      errors,
      result: calculateDaysUntilFall(
        fromMs,
        targetMs,
        resolved.hemisphere,
        fromIso
      ),
      resolvedInput: {
        ...resolved,
        equinoxIsoLocal: toDatetimeLocalValue(targetMs),
      },
    };
  } catch {
    return {
      errors: { form: 'Could not calculate days until fall.' },
      result: null,
      resolvedInput: resolved,
    };
  }
}
