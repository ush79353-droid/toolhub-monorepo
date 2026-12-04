import {
  formatForInput,
  fromMgDl,
  toMgDl,
} from './calculation';
import type {
  BloodSugarFieldErrors,
  BloodSugarInput,
  BloodSugarResult,
} from './types';

export interface BloodSugarValidation {
  isValid: boolean;
  errors: BloodSugarFieldErrors;
  result: BloodSugarResult | null;
  synced: Partial<Pick<BloodSugarInput, 'glucoseValue' | 'convertedValue'>>;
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

export function validateBloodSugarInput(
  input: BloodSugarInput
): BloodSugarValidation {
  const errors: BloodSugarFieldErrors = {};
  const synced: BloodSugarValidation['synced'] = {};

  const sourceField =
    input.driver === 'glucose' ? input.glucoseValue : input.convertedValue;
  const sourceUnit =
    input.driver === 'glucose' ? input.glucoseUnit : input.convertedUnit;
  const targetUnit =
    input.driver === 'glucose' ? input.convertedUnit : input.glucoseUnit;

  const parsed = parseNumber(sourceField);
  if (parsed.blank) {
    return {
      isValid: false,
      errors: {},
      result: null,
      synced:
        input.driver === 'glucose'
          ? { convertedValue: '' }
          : { glucoseValue: '' },
    };
  }
  if (parsed.invalid || parsed.value === null) {
    const msg = 'Enter a valid non-negative glucose value.';
    if (input.driver === 'glucose') errors.glucoseValue = msg;
    else errors.convertedValue = msg;
    return { isValid: false, errors, result: null, synced: {} };
  }
  if (parsed.value < 0) {
    const msg = 'Glucose cannot be negative.';
    if (input.driver === 'glucose') errors.glucoseValue = msg;
    else errors.convertedValue = msg;
    return { isValid: false, errors, result: null, synced: {} };
  }
  if (parsed.value > 2000) {
    const msg = 'Value is outside a plausible glucose range.';
    if (input.driver === 'glucose') errors.glucoseValue = msg;
    else errors.convertedValue = msg;
    return { isValid: false, errors, result: null, synced: {} };
  }

  const mgDl = toMgDl(parsed.value, sourceUnit);
  const glucoseDisplay = fromMgDl(mgDl, input.glucoseUnit);
  const convertedDisplay = fromMgDl(mgDl, input.convertedUnit);

  if (input.driver === 'glucose') {
    synced.convertedValue = formatForInput(convertedDisplay, targetUnit);
  } else {
    synced.glucoseValue = formatForInput(glucoseDisplay, targetUnit);
  }

  const result: BloodSugarResult = {
    glucoseMgDl: mgDl,
    glucoseDisplay,
    convertedDisplay,
    glucoseUnit: input.glucoseUnit,
    convertedUnit: input.convertedUnit,
    formattedGlucose: formatForInput(glucoseDisplay, input.glucoseUnit),
    formattedConverted: formatForInput(convertedDisplay, input.convertedUnit),
    disclaimer:
      'Unit converter only (mg/dL ↔ mmol/L). Not a glucose interpretation, diagnosis, or treatment guide.',
  };

  return { isValid: true, errors: {}, result, synced };
}
