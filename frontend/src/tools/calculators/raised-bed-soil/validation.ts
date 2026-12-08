import { calculateRaisedBedSoil } from './calculation';
import type {
  RaisedBedSoilFieldErrors,
  RaisedBedSoilInput,
  RaisedBedSoilResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function validateRaisedBedSoilInput(input: RaisedBedSoilInput): {
  errors: RaisedBedSoilFieldErrors;
  result: RaisedBedSoilResult | null;
} {
  const errors: RaisedBedSoilFieldErrors = {};
  if (parseNum(input.length) === null || (parseNum(input.length) ?? 0) <= 0) {
    errors.length = 'Enter a positive length.';
  }
  if (parseNum(input.width) === null || (parseNum(input.width) ?? 0) <= 0) {
    errors.width = 'Enter a positive width.';
  }
  if (parseNum(input.depthCm) === null || (parseNum(input.depthCm) ?? 0) <= 0) {
    errors.depthCm = 'Enter a positive depth.';
  }
  if (
    parseNum(input.quantity) === null ||
    (parseNum(input.quantity) ?? 0) <= 0
  ) {
    errors.quantity = 'Enter bed count ≥ 1.';
  }

  if (Object.keys(errors).length > 0) return { errors, result: null };

  try {
    return { errors: {}, result: calculateRaisedBedSoil(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
