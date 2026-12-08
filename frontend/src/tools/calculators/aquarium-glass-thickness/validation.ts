import {
  calculateAquariumGlass,
  normalizeAquariumDimensions,
  parseNumber,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type AquariumGlassInput,
  type AquariumGlassResult,
  type FieldErrors,
} from './types';

export function validateAquariumInputs(
  input: AquariumGlassInput,
): FieldErrors {
  const errors: FieldErrors = {};
  const length = parseNumber(input.length);
  const width = parseNumber(input.width);
  const height = parseNumber(input.height);
  const sf = parseNumber(input.safetyFactor);
  const wd = parseNumber(input.waterDensity);
  const gd = parseNumber(input.glassDensity);
  const depth = parseNumber(input.waterDepth);
  const custom = parseNumber(input.customStrengthMpa);
  const extra = parseNumber(input.extraWeightKg);

  if (length == null || length <= 0) {
    errors.length = 'Enter a positive length.';
  }
  if (width == null || width <= 0) {
    errors.width = 'Enter a positive width.';
  }
  if (height == null || height <= 0) {
    errors.height = 'Enter a positive height.';
  }
  if (input.waterDepth.trim() !== '' && (depth == null || depth <= 0)) {
    errors.waterDepth = 'Enter a positive water depth or leave blank.';
  }
  if (sf == null || sf < 1 || sf > 20) {
    errors.safetyFactor = 'Use a safety factor between 1 and 20.';
  }
  if (input.glassType === 'custom' && (custom == null || custom <= 0 || custom > 200)) {
    errors.customStrengthMpa = 'Enter a positive strength in MPa (≤ 200).';
  }
  if (wd == null || wd < 500 || wd > 1500) {
    errors.waterDensity = 'Water density should be about 500–1500 kg/m³.';
  }
  if (gd == null || gd < 1000 || gd > 4000) {
    errors.glassDensity = 'Glass density should be about 1000–4000 kg/m³.';
  }
  if (input.extraWeightKg.trim() !== '' && (extra == null || extra < 0)) {
    errors.extraWeightKg = 'Extra weight must be zero or positive (kg).';
  }
  return errors;
}

export function evaluateAquariumGlass(input: AquariumGlassInput): {
  errors: FieldErrors;
  result: AquariumGlassResult | null;
} {
  const errors = validateAquariumInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }
  const dims = normalizeAquariumDimensions(input);
  if (!dims) {
    return { errors: { form: 'Unable to normalize dimensions.' }, result: null };
  }
  if (
    !(dims.lengthM > 0) ||
    !(dims.widthM > 0) ||
    !(dims.heightM > 0) ||
    !(dims.waterDepthM > 0)
  ) {
    return {
      errors: { form: 'Dimensions must convert to positive SI values.' },
      result: null,
    };
  }
  return { errors: {}, result: calculateAquariumGlass(dims) };
}

export function resetAquariumGlass(): AquariumGlassInput {
  return createDefaultInput();
}

export function clearAquariumGlass(): AquariumGlassInput {
  return createBlankInput();
}
