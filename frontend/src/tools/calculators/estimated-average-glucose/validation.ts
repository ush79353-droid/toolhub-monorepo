import {
  a1cFromEagMgDl,
  calculateEstimatedAverageGlucose,
  displayToMgDl,
  mgDlToDisplay,
  roundA1c,
  roundGlucose,
} from './calculation';
import type {
  EstimatedAverageGlucoseFieldErrors,
  EstimatedAverageGlucoseInput,
  EstimatedAverageGlucoseResult,
} from './types';

export interface EstimatedAverageGlucoseValidation {
  isValid: boolean;
  errors: EstimatedAverageGlucoseFieldErrors;
  result: EstimatedAverageGlucoseResult | null;
  synced: Partial<
    Pick<EstimatedAverageGlucoseInput, 'a1cPercent' | 'eagValue'>
  >;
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

export function validateEstimatedAverageGlucoseInput(
  input: EstimatedAverageGlucoseInput,
): EstimatedAverageGlucoseValidation {
  const errors: EstimatedAverageGlucoseFieldErrors = {};
  const synced: EstimatedAverageGlucoseValidation['synced'] = {};

  if (input.driver === 'a1c') {
    const a1c = parseNumber(input.a1cPercent);
    if (a1c.blank) {
      return {
        isValid: false,
        errors: {},
        result: null,
        synced: { eagValue: '' },
      };
    }
    if (a1c.invalid || a1c.value === null) {
      errors.a1cPercent = 'Enter a valid HbA1c percentage.';
      return { isValid: false, errors, result: null, synced: {} };
    }
    if (a1c.value < 3 || a1c.value > 20) {
      errors.a1cPercent = 'HbA1c must be between 3% and 20%.';
      return { isValid: false, errors, result: null, synced: {} };
    }
    const result = calculateEstimatedAverageGlucose({
      a1cPercent: a1c.value,
      glucoseUnit: input.glucoseUnit,
      hasDiabetes: input.hasDiabetes,
    });
    const eagRounded = roundGlucose(result.eagDisplay, input.glucoseUnit);
    synced.eagValue =
      input.glucoseUnit === 'mmol/L'
        ? eagRounded.toFixed(1)
        : String(eagRounded);
    return { isValid: true, errors: {}, result, synced };
  }

  const eag = parseNumber(input.eagValue);
  if (eag.blank) {
    return {
      isValid: false,
      errors: {},
      result: null,
      synced: { a1cPercent: '' },
    };
  }
  if (eag.invalid || eag.value === null) {
    errors.eagValue = 'Enter a valid estimated average glucose.';
    return { isValid: false, errors, result: null, synced: {} };
  }
  const eagMgDl = displayToMgDl(eag.value, input.glucoseUnit);
  if (eagMgDl < 50 || eagMgDl > 500) {
    errors.eagValue = 'Average glucose is outside a plausible range.';
    return { isValid: false, errors, result: null, synced: {} };
  }
  const a1cPercent = a1cFromEagMgDl(eagMgDl);
  if (a1cPercent < 3 || a1cPercent > 20) {
    errors.eagValue = 'That glucose implies an HbA1c outside 3–20%.';
    return { isValid: false, errors, result: null, synced: {} };
  }
  const result = calculateEstimatedAverageGlucose({
    a1cPercent,
    glucoseUnit: input.glucoseUnit,
    hasDiabetes: input.hasDiabetes,
  });
  synced.a1cPercent = roundA1c(a1cPercent).toFixed(1);
  const display = mgDlToDisplay(result.eagMgDl, input.glucoseUnit);
  result.eagDisplay = display;
  result.formattedEag =
    input.glucoseUnit === 'mmol/L'
      ? roundGlucose(display, input.glucoseUnit).toFixed(1)
      : String(roundGlucose(display, input.glucoseUnit));
  return { isValid: true, errors: {}, result, synced };
}
