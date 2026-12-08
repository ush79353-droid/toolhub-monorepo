import { calculateSod } from './calculation';
import type { SodFieldErrors, SodInput, SodResult } from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function validateSodInput(input: SodInput): {
  errors: SodFieldErrors;
  result: SodResult | null;
} {
  const errors: SodFieldErrors = {};
  if (parseNum(input.lengthM) === null || (parseNum(input.lengthM) ?? 0) <= 0)
    errors.lengthM = 'Enter length.';
  if (parseNum(input.widthM) === null || (parseNum(input.widthM) ?? 0) <= 0)
    errors.widthM = 'Enter width.';
  if (parseNum(input.wastePercent) === null || (parseNum(input.wastePercent) ?? -1) < 0)
    errors.wastePercent = 'Enter waste %.';
  if (parseNum(input.rollLengthM) === null || (parseNum(input.rollLengthM) ?? 0) <= 0)
    errors.rollLengthM = 'Enter roll length.';
  if (parseNum(input.rollWidthM) === null || (parseNum(input.rollWidthM) ?? 0) <= 0)
    errors.rollWidthM = 'Enter roll width.';
  if (parseNum(input.pricePerM2Pkr) === null || (parseNum(input.pricePerM2Pkr) ?? -1) < 0)
    errors.pricePerM2Pkr = 'Enter PKR price per m².';

  if (Object.keys(errors).length > 0) return { errors, result: null };

  try {
    return { errors: {}, result: calculateSod(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
