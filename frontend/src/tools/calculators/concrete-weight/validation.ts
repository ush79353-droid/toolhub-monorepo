import {
  CONCRETE_MATERIALS,
  calculateConcreteWeight,
} from './calculation';
import type {
  ConcreteWeightFieldErrors,
  ConcreteWeightInput,
  ConcreteWeightResult,
} from './types';

export interface ConcreteWeightValidation {
  isValid: boolean;
  errors: ConcreteWeightFieldErrors;
  result: ConcreteWeightResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateConcreteWeightInput(
  input: ConcreteWeightInput,
): ConcreteWeightValidation {
  if (input.volumeM3.trim() === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ConcreteWeightFieldErrors = {};
  const vol = parseNum(input.volumeM3);
  let volumeM3: number | null = null;
  if (vol.blank || vol.invalid || vol.value === null || !(vol.value > 0)) {
    errors.volumeM3 = 'Enter a positive volume.';
  } else volumeM3 = vol.value;

  const dens = parseNum(input.densityKgM3);
  let densityKgM3: number | null = null;
  if (dens.blank || dens.invalid || dens.value === null || !(dens.value > 0)) {
    errors.densityKgM3 = 'Enter a positive density.';
  } else densityKgM3 = dens.value;

  if (
    Object.keys(errors).length > 0 ||
    volumeM3 === null ||
    densityKgM3 === null
  ) {
    return { isValid: false, errors, result: null };
  }

  const catalog = CONCRETE_MATERIALS[input.materialId].densityKgM3;
  const densityOverridden =
    input.densityOverride || Math.abs(densityKgM3 - catalog) > 1e-9;

  try {
    const result = calculateConcreteWeight({
      volumeM3,
      densityKgM3,
      densityOverridden,
      materialId: input.materialId,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate concrete weight.',
      },
      result: null,
    };
  }
}
