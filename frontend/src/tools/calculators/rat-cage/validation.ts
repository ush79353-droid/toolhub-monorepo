import { calculateRatCage } from './calculation';
import type {
  RatCageFieldErrors,
  RatCageInput,
  RatCageResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function validateRatCageInput(input: RatCageInput): {
  errors: RatCageFieldErrors;
  result: RatCageResult | null;
} {
  const errors: RatCageFieldErrors = {};
  if (parseNum(input.heightCm) === null || (parseNum(input.heightCm) ?? 0) <= 0)
    errors.heightCm = 'Enter positive height.';
  if (parseNum(input.lengthCm) === null || (parseNum(input.lengthCm) ?? 0) <= 0)
    errors.lengthCm = 'Enter positive length.';
  if (parseNum(input.widthCm) === null || (parseNum(input.widthCm) ?? 0) <= 0)
    errors.widthCm = 'Enter positive width.';
  if (input.spaceMode === 'custom') {
    if (
      parseNum(input.customLitersPerRat) === null ||
      (parseNum(input.customLitersPerRat) ?? 0) <= 0
    ) {
      errors.customLitersPerRat = 'Enter liters per rat.';
    }
  }
  if (Object.keys(errors).length > 0) return { errors, result: null };

  try {
    return { errors: {}, result: calculateRatCage(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
