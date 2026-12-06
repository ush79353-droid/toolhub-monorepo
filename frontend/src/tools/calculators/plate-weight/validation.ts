import { calculatePlateWeight } from './calculation';
import {
  PLATE_DENSITY_KG_M3,
  type PlateWeightFieldErrors,
  type PlateWeightInput,
  type PlateWeightResult,
} from './types';

export interface PlateWeightValidation {
  isValid: boolean;
  errors: PlateWeightFieldErrors;
  result: PlateWeightResult | null;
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

export function validatePlateWeightInput(
  input: PlateWeightInput,
): PlateWeightValidation {
  const L = parseNum(input.lengthCm);
  const W = parseNum(input.widthCm);
  const D = parseNum(input.diameterCm);
  const T = parseNum(input.thicknessCm);
  const Q = parseNum(input.quantity);
  const dens = parseNum(input.densityKgM3);

  if (T.blank && L.blank && W.blank && D.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PlateWeightFieldErrors = {};
  const pos = (
    key: keyof PlateWeightInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ): number | null => {
    if (parsed.blank) {
      errors[key] = `Enter ${label}.`;
      return null;
    }
    if (parsed.invalid || parsed.value === null || !(parsed.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const thicknessCm = pos('thicknessCm', T, 'thickness');
  const quantity = pos('quantity', Q, 'quantity');
  let lengthCm: number | null = null;
  let widthCm: number | null = null;
  let diameterCm: number | null = null;
  if (input.shape === 'rectangular') {
    lengthCm = pos('lengthCm', L, 'length');
    widthCm = pos('widthCm', W, 'width');
  } else {
    diameterCm = pos('diameterCm', D, 'diameter');
  }

  let densityKgM3: number | null = null;
  if (input.material === 'custom') {
    densityKgM3 = pos('densityKgM3', dens, 'density');
  } else {
    densityKgM3 = PLATE_DENSITY_KG_M3[input.material];
  }

  if (
    Object.keys(errors).length > 0 ||
    thicknessCm === null ||
    quantity === null ||
    densityKgM3 === null
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculatePlateWeight({
      densityKgM3,
      shape: input.shape,
      lengthCm,
      widthCm,
      diameterCm,
      thicknessCm,
      quantity,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate plate weight.',
      },
      result: null,
    };
  }
}
