import { calculatePunchForce } from './calculation';
import {
  MATERIAL_SHEAR_MPA,
  type PunchForceFieldErrors,
  type PunchForceInput,
  type PunchForceResult,
} from './types';

export interface PunchForceValidation {
  isValid: boolean;
  errors: PunchForceFieldErrors;
  result: PunchForceResult | null;
  derived: Partial<PunchForceInput>;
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

export function validatePunchForceInput(
  input: PunchForceInput,
): PunchForceValidation {
  const perimeter = parseNum(input.perimeterMm);
  const thickness = parseNum(input.thicknessMm);
  const shearIn = parseNum(input.shearMpa);

  if (perimeter.blank && thickness.blank) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: PunchForceFieldErrors = {};
  const derived: Partial<PunchForceInput> = {};

  if (
    perimeter.blank ||
    perimeter.invalid ||
    perimeter.value === null ||
    !(perimeter.value > 0)
  ) {
    errors.perimeterMm = 'Enter a positive perimeter.';
  }
  if (
    thickness.blank ||
    thickness.invalid ||
    thickness.value === null ||
    !(thickness.value > 0)
  ) {
    errors.thicknessMm = 'Enter a positive thickness.';
  }

  let shearMpa: number | null = null;
  if (input.material !== 'custom') {
    shearMpa = MATERIAL_SHEAR_MPA[input.material];
    derived.shearMpa = String(shearMpa);
  } else if (
    shearIn.blank ||
    shearIn.invalid ||
    shearIn.value === null ||
    !(shearIn.value > 0)
  ) {
    errors.shearMpa = 'Enter a positive shear strength.';
  } else {
    shearMpa = shearIn.value;
  }

  if (Object.keys(errors).length > 0 || shearMpa === null) {
    return { isValid: false, errors, result: null, derived };
  }

  try {
    const result = calculatePunchForce({
      perimeterMm: perimeter.value!,
      thicknessMm: thickness.value!,
      shearMpa,
    });
    return { isValid: true, errors: {}, result, derived };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate.',
      },
      result: null,
      derived,
    };
  }
}
