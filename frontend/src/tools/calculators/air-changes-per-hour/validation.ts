import { calculateAirChangesPerHour } from './calculation';
import type { AchFieldErrors, AchInput, AchResult } from './types';

export interface AchValidation {
  isValid: boolean;
  errors: AchFieldErrors;
  result: AchResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateAchInput(input: AchInput): AchValidation {
  const area = parseNumber(input.area);
  const height = parseNumber(input.height);
  const airflow = parseNumber(input.airflow);

  if (area.blank && height.blank && airflow.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: AchFieldErrors = {};
  if (area.blank || area.invalid || area.value === null || area.value <= 0) {
    errors.area = 'Enter a positive floor area.';
  }
  if (
    height.blank ||
    height.invalid ||
    height.value === null ||
    height.value <= 0
  ) {
    errors.height = 'Enter a positive ceiling height.';
  }
  if (
    airflow.blank ||
    airflow.invalid ||
    airflow.value === null ||
    airflow.value < 0
  ) {
    errors.airflow = 'Enter a non-negative airflow rate.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateAirChangesPerHour({
      area: area.value!,
      areaUnit: input.areaUnit,
      height: height.value!,
      heightUnit: input.heightUnit,
      airflow: airflow.value!,
      volumeUnit: input.volumeUnit,
      timeUnit: input.timeUnit,
    });
    return { isValid: true, errors: {}, result };
  } catch {
    return {
      isValid: false,
      errors: { form: 'Could not calculate ACH.' },
      result: null,
    };
  }
}
