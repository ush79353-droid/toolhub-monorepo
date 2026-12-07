import { calculateSteelWeight } from './calculation';
import type {
  SteelWeightFieldErrors,
  SteelWeightInput,
  SteelWeightResult,
} from './types';

export interface SteelWeightValidation {
  isValid: boolean;
  errors: SteelWeightFieldErrors;
  result: SteelWeightResult | null;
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

function requirePos(
  errors: SteelWeightFieldErrors,
  key: keyof SteelWeightInput,
  raw: string,
  label: string,
): number | null {
  const parsed = parseNum(raw);
  if (
    parsed.blank ||
    parsed.invalid ||
    parsed.value === null ||
    !(parsed.value > 0)
  ) {
    errors[key] = `Enter a positive ${label}.`;
    return null;
  }
  return parsed.value;
}

export function validateSteelWeightInput(
  input: SteelWeightInput,
): SteelWeightValidation {
  const primaryBlank =
    (input.shape === 'roundBar' && input.diameterMm.trim() === '') ||
    (input.shape === 'squareBar' && input.sideMm.trim() === '') ||
    ((input.shape === 'rectangularBar' || input.shape === 'plate') &&
      input.widthMm.trim() === '' &&
      input.heightMm.trim() === '') ||
    (input.shape === 'hexBar' && input.diameterMm.trim() === '') ||
    (input.shape === 'circularTube' && input.diameterMm.trim() === '');

  if (primaryBlank && input.lengthMm.trim() === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SteelWeightFieldErrors = {};
  let diameterMm: number | undefined;
  let sideMm: number | undefined;
  let widthMm: number | undefined;
  let heightMm: number | undefined;
  let wallMm: number | undefined;
  let thicknessMm: number | undefined;
  let lengthMm = 0;

  switch (input.shape) {
    case 'roundBar':
      diameterMm =
        requirePos(errors, 'diameterMm', input.diameterMm, 'diameter') ??
        undefined;
      lengthMm =
        requirePos(errors, 'lengthMm', input.lengthMm, 'length') ?? 0;
      break;
    case 'squareBar':
      sideMm = requirePos(errors, 'sideMm', input.sideMm, 'side') ?? undefined;
      lengthMm =
        requirePos(errors, 'lengthMm', input.lengthMm, 'length') ?? 0;
      break;
    case 'rectangularBar':
      widthMm =
        requirePos(errors, 'widthMm', input.widthMm, 'width') ?? undefined;
      heightMm =
        requirePos(errors, 'heightMm', input.heightMm, 'height') ?? undefined;
      lengthMm =
        requirePos(errors, 'lengthMm', input.lengthMm, 'length') ?? 0;
      break;
    case 'hexBar':
      diameterMm =
        requirePos(
          errors,
          'diameterMm',
          input.diameterMm,
          'flat-to-flat size',
        ) ?? undefined;
      lengthMm =
        requirePos(errors, 'lengthMm', input.lengthMm, 'length') ?? 0;
      break;
    case 'circularTube':
      diameterMm =
        requirePos(errors, 'diameterMm', input.diameterMm, 'outer diameter') ??
        undefined;
      wallMm =
        requirePos(errors, 'wallMm', input.wallMm, 'wall thickness') ??
        undefined;
      lengthMm =
        requirePos(errors, 'lengthMm', input.lengthMm, 'length') ?? 0;
      break;
    case 'plate':
      widthMm =
        requirePos(errors, 'widthMm', input.widthMm, 'width') ?? undefined;
      heightMm =
        requirePos(errors, 'heightMm', input.heightMm, 'length') ?? undefined;
      thicknessMm =
        requirePos(errors, 'thicknessMm', input.thicknessMm, 'thickness') ??
        undefined;
      lengthMm = 1;
      break;
  }

  const qtyParsed = parseNum(input.quantity);
  let quantity: number | null = null;
  if (
    qtyParsed.blank ||
    qtyParsed.invalid ||
    qtyParsed.value === null ||
    !(qtyParsed.value > 0) ||
    !Number.isInteger(qtyParsed.value)
  ) {
    errors.quantity = 'Enter a positive whole quantity.';
  } else {
    quantity = qtyParsed.value;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateSteelWeight({
      steelType: input.steelType,
      shape: input.shape,
      diameterMm,
      sideMm,
      widthMm,
      heightMm,
      wallMm,
      lengthMm,
      thicknessMm,
      quantity: quantity!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate steel weight.',
      },
      result: null,
    };
  }
}
