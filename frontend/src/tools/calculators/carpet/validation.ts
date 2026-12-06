import {
  areaToM2,
  calculateCarpet,
  lengthToMeters,
} from './calculation';
import type {
  CarpetFieldErrors,
  CarpetInput,
  CarpetResult,
} from './types';

export interface CarpetValidation {
  isValid: boolean;
  errors: CarpetFieldErrors;
  result: CarpetResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

function requirePositive(
  parsed: ReturnType<typeof parseNumber>,
  key: keyof CarpetFieldErrors,
  label: string,
  errors: CarpetFieldErrors,
): number | null {
  if (parsed.blank || parsed.invalid || parsed.value === null || parsed.value <= 0) {
    errors[key] = `Enter a positive ${label}.`;
    return null;
  }
  return parsed.value;
}

export function validateCarpetInput(input: CarpetInput): CarpetValidation {
  const length = parseNumber(input.length);
  const width = parseNumber(input.width);
  const radius = parseNumber(input.radius);
  const axisA = parseNumber(input.axisA);
  const axisB = parseNumber(input.axisB);
  const side = parseNumber(input.side);
  const areaManual = parseNumber(input.areaManual);
  const price = parseNumber(input.pricePerArea);

  const dimBlank =
    length.blank &&
    width.blank &&
    radius.blank &&
    axisA.blank &&
    axisB.blank &&
    side.blank &&
    areaManual.blank;

  if (dimBlank && price.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: CarpetFieldErrors = {};
  const dims: {
    lengthM?: number;
    widthM?: number;
    radiusM?: number;
    axisAM?: number;
    axisBM?: number;
    sideM?: number;
    areaM2?: number;
  } = {};

  switch (input.shape) {
    case 'rectangle': {
      const L = requirePositive(length, 'length', 'length', errors);
      const W = requirePositive(width, 'width', 'width', errors);
      if (L !== null) dims.lengthM = lengthToMeters(L, input.dimUnit);
      if (W !== null) dims.widthM = lengthToMeters(W, input.dimUnit);
      break;
    }
    case 'circle': {
      const r = requirePositive(radius, 'radius', 'radius', errors);
      if (r !== null) dims.radiusM = lengthToMeters(r, input.dimUnit);
      break;
    }
    case 'ellipse': {
      const a = requirePositive(axisA, 'axisA', 'axis A', errors);
      const b = requirePositive(axisB, 'axisB', 'axis B', errors);
      if (a !== null) dims.axisAM = lengthToMeters(a, input.dimUnit);
      if (b !== null) dims.axisBM = lengthToMeters(b, input.dimUnit);
      break;
    }
    case 'pentagon':
    case 'hexagon': {
      const s = requirePositive(side, 'side', 'side length', errors);
      if (s !== null) dims.sideM = lengthToMeters(s, input.dimUnit);
      break;
    }
    case 'other': {
      const a = requirePositive(areaManual, 'areaManual', 'carpet area', errors);
      if (a !== null) dims.areaM2 = areaToM2(a, input.areaUnit);
      break;
    }
  }

  if (price.blank || price.invalid || price.value === null || price.value < 0) {
    errors.pricePerArea = 'Enter a non-negative price per area.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCarpet({
      shape: input.shape,
      ...dims,
      pricePerArea: price.value!,
      priceAreaUnit: input.areaUnit,
      displayAreaUnit: input.areaUnit,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate carpet cost.',
      },
      result: null,
    };
  }
}
