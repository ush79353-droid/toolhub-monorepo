import { calculateCrushedStone } from './calculation';
import type {
  CrushedStoneFieldErrors,
  CrushedStoneInput,
  CrushedStoneResult,
} from './types';

export interface CrushedStoneValidation {
  isValid: boolean;
  errors: CrushedStoneFieldErrors;
  result: CrushedStoneResult | null;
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

export function validateCrushedStoneInput(
  input: CrushedStoneInput,
): CrushedStoneValidation {
  const blankDims =
    input.shape === 'rectangular'
      ? input.lengthM.trim() === '' && input.widthM.trim() === ''
      : input.diameterM.trim() === '';
  if (blankDims && input.depthCm.trim() === '') {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: CrushedStoneFieldErrors = {};
  const pos = (
    key: keyof CrushedStoneInput,
    raw: string,
    label: string,
  ): number | null => {
    const p = parseNum(raw);
    if (p.blank || p.invalid || p.value === null || !(p.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return p.value;
  };

  let lengthM: number | undefined;
  let widthM: number | undefined;
  let diameterM: number | undefined;
  if (input.shape === 'rectangular') {
    lengthM = pos('lengthM', input.lengthM, 'length') ?? undefined;
    widthM = pos('widthM', input.widthM, 'width') ?? undefined;
  } else {
    diameterM = pos('diameterM', input.diameterM, 'diameter') ?? undefined;
  }
  const depthCm = pos('depthCm', input.depthCm, 'depth');
  const wasteParsed = parseNum(input.wastePct);
  let wastePct = 10;
  if (!wasteParsed.blank) {
    if (
      wasteParsed.invalid ||
      wasteParsed.value === null ||
      wasteParsed.value < 0
    ) {
      errors.wastePct = 'Enter a non-negative waste percent.';
    } else wastePct = wasteParsed.value;
  }

  if (
    Object.keys(errors).length > 0 ||
    depthCm === null ||
    (input.shape === 'rectangular'
      ? lengthM === undefined || widthM === undefined
      : diameterM === undefined)
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCrushedStone({
      shape: input.shape,
      lengthM,
      widthM,
      diameterM,
      depthM: depthCm / 100,
      wastePct,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate crushed stone.',
      },
      result: null,
    };
  }
}
