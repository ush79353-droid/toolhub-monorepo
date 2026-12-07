import { calculateDailyLightIntegral } from './calculation';
import type {
  DailyLightIntegralFieldErrors,
  DailyLightIntegralInput,
  DailyLightIntegralResult,
} from './types';

export interface DailyLightIntegralValidation {
  isValid: boolean;
  errors: DailyLightIntegralFieldErrors;
  result: DailyLightIntegralResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateDailyLightIntegralInput(
  input: DailyLightIntegralInput,
): DailyLightIntegralValidation {
  const hours = parseNum(input.lightHours);
  const ppfd = parseNum(input.ppfd);
  const dli = parseNum(input.dli);
  const provided = [hours, ppfd, dli].filter((p) => !p.blank).length;
  if (provided < 2) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: DailyLightIntegralFieldErrors = {};
  if (!hours.blank && (hours.invalid || hours.value === null || hours.value < 0 || hours.value > 24)) {
    errors.lightHours = 'Enter light hours between 0 and 24.';
  }
  if (!ppfd.blank && (ppfd.invalid || ppfd.value === null || ppfd.value < 0)) {
    errors.ppfd = 'Enter a non-negative PPFD.';
  }
  if (!dli.blank && (dli.invalid || dli.value === null || dli.value < 0)) {
    errors.dli = 'Enter a non-negative DLI.';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDailyLightIntegral({
      lightHours: hours.blank ? null : hours.value,
      ppfd: ppfd.blank ? null : ppfd.value,
      dli: dli.blank ? null : dli.value,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
