import { calculateMetalWeight } from './calculation';
import {
  METAL_DENSITY_KG_M3,
  type MetalWeightFieldErrors,
  type MetalWeightInput,
  type MetalWeightResult,
} from './types';

export interface MetalWeightValidation {
  isValid: boolean;
  errors: MetalWeightFieldErrors;
  result: MetalWeightResult | null;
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

export function validateMetalWeightInput(
  input: MetalWeightInput,
): MetalWeightValidation {
  const L = parseNum(input.lengthM);
  const W = parseNum(input.widthM);
  const T = parseNum(input.thicknessM);
  const D = parseNum(input.diameterM);
  const OD = parseNum(input.outerDiameterM);
  const WT = parseNum(input.wallThicknessM);
  const Q = parseNum(input.quantity);
  const dens = parseNum(input.densityKgM3);

  if (Q.blank && L.blank && W.blank && T.blank && D.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: MetalWeightFieldErrors = {};
  const pos = (
    key: keyof MetalWeightInput,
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

  const quantity = pos('quantity', Q, 'quantity');
  let lengthM: number | null = null;
  let widthM: number | null = null;
  let thicknessM: number | null = null;
  let diameterM: number | null = null;
  let outerDiameterM: number | null = null;
  let wallThicknessM: number | null = null;

  if (input.shape === 'rectangular') {
    lengthM = pos('lengthM', L, 'length');
    widthM = pos('widthM', W, 'width');
    thicknessM = pos('thicknessM', T, 'thickness');
  } else if (input.shape === 'sphere') {
    diameterM = pos('diameterM', D, 'diameter');
  } else if (input.shape === 'pipe') {
    lengthM = pos('lengthM', L, 'length');
    outerDiameterM = pos('outerDiameterM', OD, 'outer diameter');
    wallThicknessM = pos('wallThicknessM', WT, 'wall thickness');
  } else {
    lengthM = pos('lengthM', L, 'length');
    diameterM = pos(
      'diameterM',
      D,
      input.shape === 'hexagonal' ? 'flat-to-flat' : 'diameter',
    );
  }

  let densityKgM3: number | null = null;
  if (input.metal === 'custom') {
    densityKgM3 = pos('densityKgM3', dens, 'density');
  } else {
    densityKgM3 = METAL_DENSITY_KG_M3[input.metal];
  }

  if (Object.keys(errors).length > 0 || quantity === null || densityKgM3 === null) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateMetalWeight({
      densityKgM3,
      shape: input.shape,
      lengthM,
      widthM,
      thicknessM,
      diameterM,
      outerDiameterM,
      wallThicknessM,
      quantity,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate metal weight.',
      },
      result: null,
    };
  }
}
