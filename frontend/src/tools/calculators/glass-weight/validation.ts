import { calculateGlassWeight } from './calculation';
import type {
  GlassWeightFieldErrors,
  GlassWeightInput,
  GlassWeightResult,
} from './types';

export interface GlassWeightValidation {
  isValid: boolean;
  errors: GlassWeightFieldErrors;
  result: GlassWeightResult | null;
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

export function validateGlassWeightInput(
  input: GlassWeightInput,
): GlassWeightValidation {
  const dens = parseNum(input.densityGPerCm3);
  const H = parseNum(input.heightCm);
  const W = parseNum(input.widthCm);
  const Dia = parseNum(input.diameterCm);
  const t = parseNum(input.thicknessMm);
  const q = parseNum(input.quantity);

  const dimsBlank =
    input.shape === 'rectangular' ? H.blank && W.blank : Dia.blank;
  if (dens.blank && dimsBlank && t.blank && q.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: GlassWeightFieldErrors = {};
  if (dens.blank || dens.invalid || dens.value === null || !(dens.value > 0)) {
    errors.densityGPerCm3 = 'Enter a positive density.';
  }
  if (t.blank || t.invalid || t.value === null || !(t.value > 0)) {
    errors.thicknessMm = 'Enter a positive thickness.';
  }
  let quantity = 1;
  if (!q.blank) {
    if (q.invalid || q.value === null || !(q.value > 0)) {
      errors.quantity = 'Enter a positive quantity.';
    } else {
      quantity = q.value;
    }
  }
  let height: number | null = null;
  let width: number | null = null;
  let diameter: number | null = null;
  if (input.shape === 'rectangular') {
    if (H.blank || H.invalid || H.value === null || !(H.value > 0)) {
      errors.heightCm = 'Enter a positive height.';
    } else height = H.value;
    if (W.blank || W.invalid || W.value === null || !(W.value > 0)) {
      errors.widthCm = 'Enter a positive width.';
    } else width = W.value;
  } else if (Dia.blank || Dia.invalid || Dia.value === null || !(Dia.value > 0)) {
    errors.diameterCm = 'Enter a positive diameter.';
  } else {
    diameter = Dia.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateGlassWeight({
      densityGPerCm3: dens.value!,
      shape: input.shape,
      heightCm: height,
      widthCm: width,
      diameterCm: diameter,
      thicknessMm: t.value!,
      quantity,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate glass weight.',
      },
      result: null,
    };
  }
}
