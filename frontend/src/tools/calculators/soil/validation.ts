import { calculateSoil } from './calculation';
import type { SoilFieldErrors, SoilInput, SoilResult } from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function validateSoilInput(input: SoilInput): {
  errors: SoilFieldErrors;
  result: SoilResult | null;
} {
  const errors: SoilFieldErrors = {};
  if (parseNum(input.lengthM) === null || (parseNum(input.lengthM) ?? 0) <= 0)
    errors.lengthM = 'Enter length.';
  if (parseNum(input.widthM) === null || (parseNum(input.widthM) ?? 0) <= 0)
    errors.widthM = 'Enter width.';
  if (parseNum(input.depthCm) === null || (parseNum(input.depthCm) ?? 0) <= 0)
    errors.depthCm = 'Enter depth.';
  if (
    parseNum(input.densityKgPerM3) === null ||
    (parseNum(input.densityKgPerM3) ?? 0) <= 0
  ) {
    errors.densityKgPerM3 = 'Enter density.';
  }

  if (Object.keys(errors).length > 0) return { errors, result: null };

  try {
    return { errors: {}, result: calculateSoil(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
