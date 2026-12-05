import { calculateWarsawMethod } from './calculation';
import type {
  WarsawMethodFieldErrors,
  WarsawMethodInput,
  WarsawMethodResult,
} from './types';

export interface WarsawMethodValidation {
  isValid: boolean;
  errors: WarsawMethodFieldErrors;
  result: WarsawMethodResult | null;
}

const DISCLAIMER =
  'Mathematical Warsaw Method estimate only. Requires your prescribed IC ratio and clinician/pump guidance — not a treatment recommendation.';

function parseNonNeg(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim();
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value < 0) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateWarsawMethodInput(
  input: WarsawMethodInput,
): WarsawMethodValidation {
  const errors: WarsawMethodFieldErrors = {};
  const fat = parseNonNeg(input.fatGrams);
  const protein = parseNonNeg(input.proteinGrams);
  const ic = parseNonNeg(input.icRatio);

  if (fat.blank && protein.blank && ic.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (fat.blank || fat.invalid || fat.value === null) {
    errors.fatGrams = 'Enter fat grams (≥ 0).';
  }
  if (protein.blank || protein.invalid || protein.value === null) {
    errors.proteinGrams = 'Enter protein grams (≥ 0).';
  }
  if (ic.blank || ic.invalid || ic.value === null) {
    errors.icRatio = 'Enter IC ratio (g carb per unit).';
  } else if (ic.value === 0) {
    errors.icRatio = 'IC ratio must be greater than 0.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const calc = calculateWarsawMethod({
    fatGrams: fat.value!,
    proteinGrams: protein.value!,
    icRatio: ic.value!,
  });

  return {
    isValid: true,
    errors: {},
    result: { ...calc, disclaimer: DISCLAIMER },
  };
}
