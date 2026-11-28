import { calculateEventRiskCoronavirus, getLocationOption } from './calculation';
import type {
  EventRiskCoronavirusFieldErrors,
  EventRiskCoronavirusInput,
  EventRiskCoronavirusResult,
} from './types';

export interface EventRiskCoronavirusValidation {
  errors: EventRiskCoronavirusFieldErrors;
  result: EventRiskCoronavirusResult | null;
}

export function validateEventRiskCoronavirusInput(
  input: EventRiskCoronavirusInput,
): EventRiskCoronavirusValidation {
  const errors: EventRiskCoronavirusFieldErrors = {};
  const loc = getLocationOption(input.locationId);

  if (loc.kind === 'select') {
    // Screenshot default: Select + blank size → blank infected (not zero).
    if (input.eventSizeRaw.trim() === '') {
      return {
        errors: {},
        result: calculateEventRiskCoronavirus(input, {
          attendance: 0,
          customPrevalenceFraction: null,
        }),
      };
    }
  }

  let attendance = 0;
  if (input.eventSizeRaw.trim() === '') {
    if (loc.kind !== 'select') {
      errors.eventSizeRaw = 'Enter event size in people.';
    }
  } else {
    const n = Number(input.eventSizeRaw);
    if (!Number.isFinite(n) || n < 0 || !Number.isInteger(n)) {
      errors.eventSizeRaw = 'Enter a whole number of people (≥ 0).';
    } else {
      attendance = n;
    }
  }

  let customPrevalenceFraction: number | null = null;
  if (loc.kind === 'custom') {
    if (input.customPrevalencePercentRaw.trim() === '') {
      // Custom selected but no % yet → blank result, not error until typing starts.
      if (Object.keys(errors).length === 0 && input.eventSizeRaw.trim() !== '') {
        return {
          errors: {},
          result: calculateEventRiskCoronavirus(input, {
            attendance,
            customPrevalenceFraction: null,
          }),
        };
      }
    } else {
      const p = Number(input.customPrevalencePercentRaw);
      if (!Number.isFinite(p) || p < 0 || p > 100) {
        errors.customPrevalencePercentRaw =
          'Enter a prevalence percent from 0 to 100.';
      } else {
        customPrevalenceFraction = p / 100;
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors: {},
    result: calculateEventRiskCoronavirus(input, {
      attendance,
      customPrevalenceFraction,
    }),
  };
}
