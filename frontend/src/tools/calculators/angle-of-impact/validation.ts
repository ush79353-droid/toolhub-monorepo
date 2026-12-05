import {
  calculateAngleOfImpact,
  toMillimeters,
} from './calculation';
import {
  LENGTH_UNITS,
  type AngleOfImpactFieldErrors,
  type AngleOfImpactInput,
  type AngleOfImpactResult,
  type LengthUnit,
} from './types';

function parsePositive(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (!/^\d+(\.\d+)?$/.test(trimmed)) return null;
  const n = Number(trimmed);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

function isLengthUnit(u: string): u is LengthUnit {
  return (LENGTH_UNITS as readonly string[]).includes(u);
}

export function evaluateAngleOfImpact(input: AngleOfImpactInput): {
  errors: AngleOfImpactFieldErrors;
  result: AngleOfImpactResult | null;
} {
  const errors: AngleOfImpactFieldErrors = {};

  if (!isLengthUnit(input.lengthUnit) || !isLengthUnit(input.widthUnit)) {
    return {
      errors: { form: 'Select valid measurement units.' },
      result: null,
    };
  }

  const length = parsePositive(input.length);
  const width = parsePositive(input.width);

  if (length == null) {
    errors.length =
      input.length.trim() === ''
        ? 'Enter the stain length (l).'
        : 'Enter a positive number for length.';
  }

  if (width == null) {
    errors.width =
      input.width.trim() === ''
        ? 'Enter the stain width (w).'
        : 'Enter a positive number for width.';
  }

  if (length != null && width != null) {
    const lengthMm = toMillimeters(length, input.lengthUnit);
    const widthMm = toMillimeters(width, input.widthUnit);
    if (widthMm > lengthMm) {
      errors.width =
        'Width must not exceed length for this elliptical-stain model. Check measurements or units.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return { errors, result: calculateAngleOfImpact(input) };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current measurements.' },
      result: null,
    };
  }
}
