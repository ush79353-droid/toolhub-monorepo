import {
  albuminFromGdl,
  albuminToGdl,
  calculateNafldFibrosis,
  heightFromMeters,
  heightToMeters,
  weightFromKg,
  weightToKg,
} from './calculation';
import type {
  AlbuminUnit,
  HeightUnit,
  NafldFibrosisFieldErrors,
  NafldFibrosisInput,
  NafldFibrosisResult,
  WeightUnit,
} from './types';

export interface NafldFibrosisValidation {
  isValid: boolean;
  errors: NafldFibrosisFieldErrors;
  result: NafldFibrosisResult | null;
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

export function convertHeightDisplay(
  raw: string,
  from: HeightUnit,
  to: HeightUnit,
): string {
  if (from === to) return raw;
  const p = parseNumber(raw);
  if (p.value === null) return raw;
  return formatMeasure(heightFromMeters(heightToMeters(p.value, from), to));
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

export function convertAlbuminDisplay(
  raw: string,
  from: AlbuminUnit,
  to: AlbuminUnit,
): string {
  if (from === to) return raw;
  const p = parseNumber(raw);
  if (p.value === null) return raw;
  return formatMeasure(albuminFromGdl(albuminToGdl(p.value, from), to));
}

export function validateNafldFibrosisInput(
  input: NafldFibrosisInput,
): NafldFibrosisValidation {
  const errors: NafldFibrosisFieldErrors = {};
  const age = parseNumber(input.ageYears);
  const height = parseNumber(input.height);
  const weight = parseNumber(input.weight);
  const ast = parseNumber(input.ast);
  const alt = parseNumber(input.alt);
  const plt = parseNumber(input.platelets);
  const alb = parseNumber(input.albumin);

  const allBlank =
    age.blank &&
    height.blank &&
    weight.blank &&
    ast.blank &&
    alt.blank &&
    plt.blank &&
    alb.blank &&
    !input.ifgOrDiabetes;
  if (allBlank) {
    return { isValid: false, errors: {}, result: null };
  }

  if (age.blank || age.invalid || age.value === null || !(age.value > 0)) {
    errors.ageYears = 'Enter a positive age in years.';
  }
  if (
    height.blank ||
    height.invalid ||
    height.value === null ||
    !(height.value > 0)
  ) {
    errors.height = 'Enter a positive height.';
  }
  if (
    weight.blank ||
    weight.invalid ||
    weight.value === null ||
    !(weight.value > 0)
  ) {
    errors.weight = 'Enter a positive weight.';
  }
  if (ast.blank || ast.invalid || ast.value === null || ast.value < 0) {
    errors.ast = 'Enter a non-negative AST (U/L).';
  }
  if (alt.blank || alt.invalid || alt.value === null || !(alt.value > 0)) {
    errors.alt = 'Enter a positive ALT (U/L).';
  }
  if (plt.blank || plt.invalid || plt.value === null || !(plt.value > 0)) {
    errors.platelets = 'Enter a positive platelet count (×10⁹/L).';
  }
  if (alb.blank || alb.invalid || alb.value === null || !(alb.value > 0)) {
    errors.albumin = 'Enter a positive albumin.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateNafldFibrosis({
    ageYears: age.value!,
    height: height.value!,
    heightUnit: input.heightUnit,
    weight: weight.value!,
    weightUnit: input.weightUnit,
    ifgOrDiabetes: input.ifgOrDiabetes,
    ast: ast.value!,
    alt: alt.value!,
    platelets: plt.value!,
    albumin: alb.value!,
    albuminUnit: input.albuminUnit,
  });
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute NAFLD fibrosis score.' },
      result: null,
    };
  }
  return { isValid: true, errors: {}, result };
}
