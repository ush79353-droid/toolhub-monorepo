import {
  calculateCdai,
  weightFromKg,
  weightToKg,
} from './calculation';
import type {
  CdaiFieldErrors,
  CdaiInput,
  CdaiResult,
  WeightUnit,
} from './types';

export interface CdaiValidation {
  isValid: boolean;
  errors: CdaiFieldErrors;
  result: CdaiResult | null;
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

export function formatMeasure(value: number, digits = 4): string {
  return String(Number(value.toFixed(digits)));
}

export function convertWeightDisplay(
  raw: string,
  from: WeightUnit,
  to: WeightUnit,
): string {
  if (from === to) return raw;
  const p = parseNumber(raw);
  if (p.value === null) return raw;
  return formatMeasure(weightFromKg(weightToKg(p.value, from), to));
}

export function validateCdaiInput(input: CdaiInput): CdaiValidation {
  const errors: CdaiFieldErrors = {};
  const current = parseNumber(input.currentWeight);
  const ideal = parseNumber(input.idealWeight);
  const stools = parseNumber(input.liquidStools);
  const hct = parseNumber(input.hematocrit);

  const requiredBlank =
    current.blank && ideal.blank && stools.blank && hct.blank && input.sex === null;
  if (requiredBlank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (
    current.blank ||
    current.invalid ||
    current.value === null ||
    !(current.value > 0)
  ) {
    errors.currentWeight = 'Enter a positive current weight.';
  }
  if (
    ideal.blank ||
    ideal.invalid ||
    ideal.value === null ||
    !(ideal.value > 0)
  ) {
    errors.idealWeight = 'Enter a positive ideal weight.';
  }
  if (input.sex === null) {
    errors.sex = 'Select female or male.';
  }
  if (
    stools.blank ||
    stools.invalid ||
    stools.value === null ||
    stools.value < 0 ||
    !Number.isInteger(stools.value)
  ) {
    errors.liquidStools = 'Enter a non-negative whole number of liquid stools.';
  }
  if (
    hct.blank ||
    hct.invalid ||
    hct.value === null ||
    hct.value < 0 ||
    hct.value > 100
  ) {
    errors.hematocrit = 'Enter hematocrit between 0 and 100%.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateCdai({
    currentWeight: current.value!,
    idealWeight: ideal.value!,
    weightUnit: input.weightUnit,
    sex: input.sex!,
    liquidStools: stools.value!,
    antidiarrheal: input.antidiarrheal,
    abdominalPain: input.abdominalPain,
    wellBeing: input.wellBeing,
    abdominalMass: input.abdominalMass,
    hematocrit: hct.value!,
    complications: input.complications,
  });
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute CDAI.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}
