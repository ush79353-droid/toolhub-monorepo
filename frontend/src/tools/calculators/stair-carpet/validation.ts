import { calculateStairCarpet } from './calculation';
import type {
  StairCarpetFieldErrors,
  StairCarpetInput,
  StairCarpetResult,
} from './types';

export interface StairCarpetValidation {
  isValid: boolean;
  errors: StairCarpetFieldErrors;
  result: StairCarpetResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function validateStairCarpetInput(
  input: StairCarpetInput,
): StairCarpetValidation {
  const steps = parseNum(input.steps);
  const riser = parseNum(input.riserCm);
  const tread = parseNum(input.treadCm);
  const landing = parseNum(input.landingCm);
  const width = parseNum(input.widthCm);
  const extraL = parseNum(input.extraLengthCm);
  const extraW = parseNum(input.extraWidthCm);

  if (
    steps.blank &&
    riser.blank &&
    tread.blank &&
    width.blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: StairCarpetFieldErrors = {};
  if (
    steps.blank ||
    steps.invalid ||
    steps.value === null ||
    !(steps.value >= 1) ||
    !Number.isInteger(steps.value)
  ) {
    errors.steps = 'Enter a positive whole number of steps.';
  }
  if (
    riser.blank ||
    riser.invalid ||
    riser.value === null ||
    !(riser.value > 0)
  ) {
    errors.riserCm = 'Enter a positive riser rise.';
  }
  if (
    tread.blank ||
    tread.invalid ||
    tread.value === null ||
    !(tread.value > 0)
  ) {
    errors.treadCm = 'Enter a positive effective tread run.';
  }
  if (
    width.blank ||
    width.invalid ||
    width.value === null ||
    !(width.value > 0)
  ) {
    errors.widthCm = 'Enter a positive stair width.';
  }

  const landingCm =
    landing.blank || landing.value === null ? 0 : landing.value;
  if (!landing.blank && (landing.invalid || landingCm < 0)) {
    errors.landingCm = 'Landing depth cannot be negative.';
  }
  const extraLengthCm =
    extraL.blank || extraL.value === null ? 0 : extraL.value;
  if (!extraL.blank && (extraL.invalid || extraLengthCm < 0)) {
    errors.extraLengthCm = 'Extra length cannot be negative.';
  }
  const extraWidthCm =
    extraW.blank || extraW.value === null ? 0 : extraW.value;
  if (!extraW.blank && (extraW.invalid || extraWidthCm < 0)) {
    errors.extraWidthCm = 'Extra width cannot be negative.';
  }

  let nosingThicknessCm = 2;
  let nosingOverhangCm = 2.5;
  if (input.withNosing) {
    const t = parseNum(input.nosingThicknessCm);
    const o = parseNum(input.nosingOverhangCm);
    if (t.blank || t.invalid || t.value === null || !(t.value > 0)) {
      errors.nosingThicknessCm = 'Enter positive nosing thickness.';
    } else {
      nosingThicknessCm = t.value;
    }
    if (o.blank || o.invalid || o.value === null || !(o.value >= 0)) {
      errors.nosingOverhangCm = 'Enter a non-negative overhang.';
    } else {
      nosingOverhangCm = o.value;
    }
  }

  let pricePerM2: number | null = null;
  if (input.showCosts) {
    const p = parseNum(input.pricePerM2);
    if (!p.blank) {
      if (p.invalid || p.value === null || p.value < 0) {
        errors.pricePerM2 = 'Enter a non-negative price.';
      } else {
        pricePerM2 = p.value;
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateStairCarpet({
      steps: steps.value!,
      riserCm: riser.value!,
      treadCm: tread.value!,
      landingCm,
      widthCm: width.value!,
      withNosing: input.withNosing,
      nosingShape: input.nosingShape,
      nosingThicknessCm,
      nosingOverhangCm,
      extraLengthCm,
      extraWidthCm,
      pricePerM2: input.showCosts ? pricePerM2 : null,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
