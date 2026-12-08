import { convertTimeZone, parseDateTime } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type TimeZoneFieldErrors,
  type TimeZoneInput,
  type TimeZoneResult,
} from './types';
import { isIanaSupported } from './zones';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

export function evaluateTimeZone(input: TimeZoneInput): {
  errors: TimeZoneFieldErrors;
  result: TimeZoneResult | null;
} {
  const errors: TimeZoneFieldErrors = {};

  if (!isFilled(input.date)) {
    errors.date = 'Please enter a valid date.';
  }
  if (!isFilled(input.time)) {
    errors.time = 'Please enter a valid time.';
  }
  if (isFilled(input.date) && isFilled(input.time)) {
    if (!parseDateTime(input.date, input.time)) {
      errors.form = 'Please enter a valid date and time.';
    }
  }
  if (!isIanaSupported(input.fromZone)) {
    errors.fromZone = 'Please select a supported source time zone.';
  }
  if (!isIanaSupported(input.toZone)) {
    errors.toZone = 'Please select a supported destination time zone.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    const result = convertTimeZone(input);
    if (result.status === 'nonexistent') {
      return {
        errors: {
          nonexistent:
            'This local time does not exist (DST spring-forward). Choose another time.',
        },
        result,
      };
    }
    // Ambiguous fold: still convert with Earlier/Later; UI shows the choice.
    return { errors: {}, result };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to convert time zones.';
    return { errors: { form: message }, result: null };
  }
}

export function resetTimeZoneCalculator(): TimeZoneInput {
  return createDefaultInput();
}

export function clearTimeZoneCalculator(): TimeZoneInput {
  return createBlankInput();
}
