import { calculateDiyShedCost } from './calculation';
import type {
  DiyShedCostFieldErrors,
  DiyShedCostInput,
  DiyShedCostResult,
} from './types';

export interface DiyShedCostValidation {
  isValid: boolean;
  errors: DiyShedCostFieldErrors;
  result: DiyShedCostResult | null;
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

export function validateDiyShedCostInput(
  input: DiyShedCostInput,
): DiyShedCostValidation {
  const W = parseNum(input.widthM);
  const L = parseNum(input.lengthM);
  const H = parseNum(input.wallHeightM);
  if (W.blank && L.blank && H.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: DiyShedCostFieldErrors = {};

  const requirePos = (
    key: keyof DiyShedCostInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ) => {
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
  };

  const requireNonNeg = (
    key: keyof DiyShedCostInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
    allowBlankZero = false,
  ) => {
    if (parsed.blank) {
      if (allowBlankZero) return 0;
      errors[key] = `Enter a non-negative ${label}.`;
      return null;
    }
    if (parsed.invalid || parsed.value === null || parsed.value < 0) {
      errors[key] = `Enter a non-negative ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const width = requirePos('widthM', W, 'width');
  const length = requirePos('lengthM', L, 'length');
  const height = requirePos('wallHeightM', H, 'wall height');

  let rise: number | null;
  if (input.roofType === 'flat') {
    rise = requireNonNeg('roofRiseM', parseNum(input.roofRiseM), 'roof rise', true);
  } else {
    rise = requirePos('roofRiseM', parseNum(input.roofRiseM), 'roof rise');
  }
  const overhang = requireNonNeg(
    'overhangM',
    parseNum(input.overhangM),
    'overhang',
    true,
  );

  const parsePrice = (key: 'priceFloor' | 'priceWall' | 'priceRoof') => {
    const p = parseNum(input[key]);
    if (p.blank) return null;
    if (p.invalid || p.value === null || p.value < 0) {
      errors[key] = 'Enter a non-negative price.';
      return undefined;
    }
    return p.value;
  };

  const priceFloor = parsePrice('priceFloor');
  const priceWall = parsePrice('priceWall');
  const priceRoof = parsePrice('priceRoof');

  if (
    Object.keys(errors).length > 0 ||
    priceFloor === undefined ||
    priceWall === undefined ||
    priceRoof === undefined
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateDiyShedCost({
      roofType: input.roofType,
      widthM: width!,
      lengthM: length!,
      wallHeightM: height!,
      roofRiseM: rise!,
      overhangM: overhang!,
      priceFloor,
      priceWall,
      priceRoof,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate shed cost.',
      },
      result: null,
    };
  }
}
