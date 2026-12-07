import { calculateSteelPlateWeight } from './calculation';
import type {
  SteelPlateWeightFieldErrors,
  SteelPlateWeightInput,
  SteelPlateWeightResult,
} from './types';

export interface SteelPlateWeightValidation {
  isValid: boolean;
  errors: SteelPlateWeightFieldErrors;
  result: SteelPlateWeightResult | null;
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
  errors: SteelPlateWeightFieldErrors,
  key: keyof SteelPlateWeightInput,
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

export function validateSteelPlateWeightInput(
  input: SteelPlateWeightInput,
): SteelPlateWeightValidation {
  const blank =
    (input.shape === 'rectangle' &&
      input.lengthCm.trim() === '' &&
      input.widthCm.trim() === '') ||
    (input.shape === 'square' && input.sideCm.trim() === '') ||
    (input.shape === 'circular' && input.diameterCm.trim() === '') ||
    (input.shape === 'other' && input.areaCm2.trim() === '');

  if (blank && input.thicknessCm.trim() === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: SteelPlateWeightFieldErrors = {};
  let lengthCm: number | undefined;
  let widthCm: number | undefined;
  let sideCm: number | undefined;
  let diameterCm: number | undefined;
  let areaCm2: number | undefined;

  switch (input.shape) {
    case 'rectangle':
      lengthCm =
        requirePos(errors, 'lengthCm', input.lengthCm, 'length') ?? undefined;
      widthCm =
        requirePos(errors, 'widthCm', input.widthCm, 'width') ?? undefined;
      break;
    case 'square':
      sideCm = requirePos(errors, 'sideCm', input.sideCm, 'side') ?? undefined;
      break;
    case 'circular':
      diameterCm =
        requirePos(errors, 'diameterCm', input.diameterCm, 'diameter') ??
        undefined;
      break;
    case 'other':
      areaCm2 =
        requirePos(errors, 'areaCm2', input.areaCm2, 'area') ?? undefined;
      break;
  }

  const thicknessCm = requirePos(
    errors,
    'thicknessCm',
    input.thicknessCm,
    'thickness',
  );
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
    const result = calculateSteelPlateWeight({
      steelType: input.steelType,
      shape: input.shape,
      lengthCm,
      widthCm,
      sideCm,
      diameterCm,
      areaCm2,
      thicknessCm: thicknessCm!,
      quantity: quantity!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate steel plate weight.',
      },
      result: null,
    };
  }
}
