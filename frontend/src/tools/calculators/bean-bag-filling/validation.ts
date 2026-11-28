import {
  calculateBeanBagFilling,
  convertDensityToKgM3,
  convertLengthToMeters,
  convertMassToKg,
  convertVolumeToM3,
} from './calculation';
import type {
  BeanBagFillingFieldErrors,
  BeanBagFillingInput,
  BeanBagFillingResult,
} from './types';

export interface BeanBagFillingValidation {
  isValid: boolean;
  errors: BeanBagFillingFieldErrors;
  result: BeanBagFillingResult | null;
}

function parseNum(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateBeanBagInputs(
  input: BeanBagFillingInput,
): BeanBagFillingValidation {
  const errors: BeanBagFillingFieldErrors = {};
  const unit = input.lengthUnit;

  let lengthM: number | null = null;
  let widthM: number | null = null;
  let heightM: number | null = null;
  let diameterM: number | null = null;
  let customVolumeM3: number | null = null;

  if (input.shape === 'rectangular') {
    const L = parseNum(input.length);
    const W = parseNum(input.width);
    const H = parseNum(input.height);
    if (L.blank) errors.length = 'Enter length.';
    else if (L.invalid || L.value === null || !(L.value > 0))
      errors.length = 'Length must be positive.';
    else lengthM = convertLengthToMeters(L.value, unit);

    if (W.blank) errors.width = 'Enter width.';
    else if (W.invalid || W.value === null || !(W.value > 0))
      errors.width = 'Width must be positive.';
    else widthM = convertLengthToMeters(W.value, unit);

    if (H.blank) errors.height = 'Enter height.';
    else if (H.invalid || H.value === null || !(H.value > 0))
      errors.height = 'Height must be positive.';
    else heightM = convertLengthToMeters(H.value, unit);
  } else if (input.shape === 'cylindrical') {
    const D = parseNum(input.diameter);
    const H = parseNum(input.height);
    if (D.blank) errors.diameter = 'Enter diameter.';
    else if (D.invalid || D.value === null || !(D.value > 0))
      errors.diameter = 'Diameter must be positive.';
    else diameterM = convertLengthToMeters(D.value, unit);
    if (H.blank) errors.height = 'Enter height.';
    else if (H.invalid || H.value === null || !(H.value > 0))
      errors.height = 'Height must be positive.';
    else heightM = convertLengthToMeters(H.value, unit);
  } else if (input.shape === 'spherical') {
    const D = parseNum(input.diameter);
    if (D.blank) errors.diameter = 'Enter diameter.';
    else if (D.invalid || D.value === null || !(D.value > 0))
      errors.diameter = 'Diameter must be positive.';
    else diameterM = convertLengthToMeters(D.value, unit);
  } else {
    const V = parseNum(input.customVolumeLiters);
    if (V.blank) errors.customVolumeLiters = 'Enter custom volume in liters.';
    else if (V.invalid || V.value === null || !(V.value > 0))
      errors.customVolumeLiters = 'Volume must be positive.';
    else customVolumeM3 = convertVolumeToM3(V.value, 'L');
  }

  const dens = parseNum(input.density);
  if (dens.blank) errors.density = 'Enter material density.';
  else if (dens.invalid || dens.value === null || !(dens.value > 0))
    errors.density = 'Density must be positive.';

  const tf = parseNum(input.targetFillPercent);
  if (tf.blank) errors.targetFillPercent = 'Enter target fill %.';
  else if (tf.invalid || tf.value === null || tf.value < 0 || tf.value > 100)
    errors.targetFillPercent = 'Fill % must be between 0 and 100.';

  let currentFillFraction: number | null = null;
  if (input.mode === 'refill') {
    const cf = parseNum(input.currentFillPercent);
    if (cf.blank) errors.currentFillPercent = 'Enter current fill %.';
    else if (cf.invalid || cf.value === null || cf.value < 0 || cf.value > 100)
      errors.currentFillPercent = 'Current fill % must be 0–100.';
    else currentFillFraction = cf.value / 100;
  }

  const pw = parseNum(input.packageWeight);
  if (pw.blank) errors.packageWeight = 'Enter package weight.';
  else if (pw.invalid || pw.value === null || !(pw.value > 0))
    errors.packageWeight = 'Package weight must be positive.';

  let packagePrice: number | null = null;
  if (input.showCost) {
    const pp = parseNum(input.packagePrice);
    if (pp.blank) errors.packagePrice = 'Enter package price.';
    else if (pp.invalid || pp.value === null || pp.value < 0)
      errors.packagePrice = 'Price cannot be negative.';
    else packagePrice = pp.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateBeanBagFilling({
    mode: input.mode,
    shape: input.shape,
    fillingMaterial: input.fillingMaterial,
    lengthM,
    widthM,
    heightM,
    diameterM,
    customVolumeM3,
    densityKgPerM3: convertDensityToKgM3(dens.value!, input.densityUnit),
    targetFillFraction: tf.value! / 100,
    currentFillFraction,
    packageWeightKg: convertMassToKg(pw.value!, input.packageMassUnit),
    packagePrice,
    currency: input.currency,
    lengthUnit: input.lengthUnit,
    packageMassUnit: input.packageMassUnit,
  });

  if (!result) {
    errors.form = 'This combination does not produce a finite estimate.';
    return { isValid: false, errors, result: null };
  }

  return { isValid: true, errors: {}, result };
}
