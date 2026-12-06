import { calculatePipeWeight } from './calculation';
import {
  PIPE_MATERIAL_DENSITY_G_CM3,
  type PipeWeightFieldErrors,
  type PipeWeightInput,
  type PipeWeightResult,
} from './types';

export interface PipeWeightValidation {
  isValid: boolean;
  errors: PipeWeightFieldErrors;
  result: PipeWeightResult | null;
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

export function validatePipeWeightInput(
  input: PipeWeightInput,
): PipeWeightValidation {
  const Do = parseNum(input.outerDiameterCm);
  const Di = parseNum(input.innerDiameterCm);
  const t = parseNum(input.wallThicknessCm);
  const L = parseNum(input.lengthM);
  const Q = parseNum(input.quantity);
  const dens = parseNum(input.densityGCm3);

  if (Do.blank && Di.blank && t.blank && L.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PipeWeightFieldErrors = {};
  const pos = (
    key: keyof PipeWeightInput,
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

  const outerDiameterCm = pos('outerDiameterCm', Do, 'outer diameter');
  const lengthM = pos('lengthM', L, 'length');

  let innerDiameterCm: number | null = null;
  let wallThicknessCm: number | null = null;
  if (!Di.blank) {
    if (Di.invalid || Di.value === null || !(Di.value > 0)) {
      errors.innerDiameterCm = 'Enter a positive inner diameter.';
    } else innerDiameterCm = Di.value;
  }
  if (!t.blank) {
    if (t.invalid || t.value === null || !(t.value > 0)) {
      errors.wallThicknessCm = 'Enter a positive wall thickness.';
    } else wallThicknessCm = t.value;
  }
  if (innerDiameterCm === null && wallThicknessCm === null) {
    errors.wallThicknessCm = 'Enter wall thickness or inner diameter.';
  }

  let densityGCm3: number | null = null;
  if (input.material === 'custom') {
    densityGCm3 = pos('densityGCm3', dens, 'density');
  } else {
    densityGCm3 = PIPE_MATERIAL_DENSITY_G_CM3[input.material];
  }

  let quantity = 1;
  if (input.showMultiple) {
    const q = pos('quantity', Q, 'quantity');
    if (q !== null) quantity = q;
  } else if (!Q.blank && Q.value !== null && Q.value > 0) {
    quantity = Q.value;
  }

  if (
    Object.keys(errors).length > 0 ||
    outerDiameterCm === null ||
    lengthM === null ||
    densityGCm3 === null
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculatePipeWeight({
      densityGCm3,
      outerDiameterCm,
      innerDiameterCm,
      wallThicknessCm,
      lengthM,
      quantity,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate pipe weight.',
      },
      result: null,
    };
  }
}
