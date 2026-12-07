import { calculateDnaConcentration } from './calculation';
import {
  CONVERSION_FACTORS,
  type DnaConcentrationFieldErrors,
  type DnaConcentrationInput,
  type DnaConcentrationResult,
} from './types';

export interface DnaConcentrationValidation {
  isValid: boolean;
  errors: DnaConcentrationFieldErrors;
  result: DnaConcentrationResult | null;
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

export function validateDnaConcentrationInput(
  input: DnaConcentrationInput,
): DnaConcentrationValidation {
  const abs = parseNum(input.absorbance);
  const path = parseNum(input.pathlengthCm);
  const dil = parseNum(input.dilutionFactor);
  const cf = parseNum(input.conversionFactor);

  if (abs.blank || path.blank || dil.blank || cf.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: DnaConcentrationFieldErrors = {};
  if (abs.invalid || abs.value === null || abs.value < 0) {
    errors.absorbance = 'Enter a non-negative absorbance.';
  }
  if (path.invalid || path.value === null || !(path.value > 0)) {
    errors.pathlengthCm = 'Enter a positive pathlength (cm).';
  }
  if (dil.invalid || dil.value === null || !(dil.value > 0)) {
    errors.dilutionFactor = 'Enter a positive dilution factor.';
  }
  if (cf.invalid || cf.value === null || !(cf.value > 0)) {
    errors.conversionFactor = 'Enter a positive conversion factor.';
  }
  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDnaConcentration({
      absorbance: abs.value!,
      pathlengthCm: path.value!,
      dilutionFactor: dil.value!,
      conversionFactor: cf.value!,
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

export function conversionFactorForType(
  sampleType: DnaConcentrationInput['sampleType'],
): string | null {
  if (sampleType === 'custom') return null;
  return String(CONVERSION_FACTORS[sampleType]);
}
