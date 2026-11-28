/**
 * Shoelace Length Calculator — input parsing and validation.
 */

import { calculateShoelaceLength, convertLengthToMm } from './calculation';
import {
  LACING_PATTERNS,
  type LengthUnit,
  type ShoelaceFieldErrors,
  type ShoelaceInput,
  type ShoelaceResult,
} from './types';

const MAX_MM = 5000;
const MIN_PAIRS = 2;
const MAX_PAIRS = 20;

function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

function positiveLength(
  raw: string,
  unit: LengthUnit,
  label: string,
  allowZero = false,
): { mm: number | null; error?: string } {
  const n = parseNumber(raw);
  if (n == null) return { mm: null, error: `Enter ${label}.` };
  if (n < 0 || (!allowZero && n === 0)) {
    return {
      mm: null,
      error: allowZero
        ? `${label} cannot be negative.`
        : `${label} must be greater than zero.`,
    };
  }
  const mm = convertLengthToMm(n, unit);
  if (mm > MAX_MM) {
    return { mm: null, error: `${label} is unrealistically large.` };
  }
  return { mm };
}

export function validateShoelaceInputs(input: ShoelaceInput): {
  errors: ShoelaceFieldErrors;
  result: ShoelaceResult | null;
} {
  const errors: ShoelaceFieldErrors = {};
  const unit = input.unit;

  if (!LACING_PATTERNS.includes(input.pattern)) {
    errors.form = 'Unsupported lacing pattern.';
  }

  const pairsRaw = parseNumber(input.eyeletPairs);
  if (pairsRaw == null) {
    errors.eyeletPairs = 'Enter eyelet pairs.';
  } else if (!Number.isInteger(pairsRaw)) {
    errors.eyeletPairs = 'Eyelet pairs must be a whole number.';
  } else if (pairsRaw < MIN_PAIRS || pairsRaw > MAX_PAIRS) {
    errors.eyeletPairs = `Eyelet pairs must be between ${MIN_PAIRS} and ${MAX_PAIRS}.`;
  }

  const h = positiveLength(input.horizontalSpacing, unit, 'Horizontal spacing');
  if (h.error) errors.horizontalSpacing = h.error;

  const v = positiveLength(input.verticalSpacing, unit, 'Vertical spacing');
  if (v.error) errors.verticalSpacing = v.error;

  const f = positiveLength(input.freeEndLength, unit, 'Free-end length', true);
  if (f.error) errors.freeEndLength = f.error;

  const a = positiveLength(
    input.eyeletAllowance || '0',
    unit,
    'Eyelet allowance',
    true,
  );
  if (a.error) errors.eyeletAllowance = a.error;

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const result = calculateShoelaceLength({
    pattern: input.pattern,
    eyeletPairs: pairsRaw!,
    horizontalMm: h.mm!,
    verticalMm: v.mm!,
    freeEndMm: f.mm!,
    eyeletAllowanceMm: a.mm ?? 0,
  });

  return { errors: {}, result };
}
