/**
 * Weighted Blanket Calculator — input parsing and validation.
 */

import {
  calculateWeightedBlanket,
  resolvePreferencePercent,
  toKg,
} from './calculation';
import type {
  WeightedBlanketFieldErrors,
  WeightedBlanketInput,
  WeightedBlanketResult,
} from './types';

const MAX_BODY_KG = 350;
const MIN_PERCENT = 5;
const MAX_PERCENT = 15;

function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

function parseWeight(
  raw: string,
  unit: 'kg' | 'lb',
  label: string,
  required: boolean,
): { kg: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') {
    return required ? { kg: null, error: `Enter ${label}.` } : { kg: null };
  }
  const n = parseNumber(raw);
  if (n == null) return { kg: null, error: `Enter a valid ${label}.` };
  if (n <= 0) return { kg: null, error: `${label} must be greater than zero.` };
  const kg = toKg(n, unit);
  if (kg > MAX_BODY_KG) {
    return { kg: null, error: `${label} is unrealistically large.` };
  }
  return { kg };
}

export function validateWeightedBlanketInputs(
  input: WeightedBlanketInput,
): {
  errors: WeightedBlanketFieldErrors;
  result: WeightedBlanketResult | null;
} {
  const errors: WeightedBlanketFieldErrors = {};

  const p1 = parseWeight(
    input.person1Weight,
    input.person1Unit,
    input.mode === 'couple' ? 'Person 1 weight' : 'Your weight',
    true,
  );
  if (p1.error) errors.person1Weight = p1.error;

  let p2Kg: number | null = null;
  if (input.mode === 'couple') {
    const p2 = parseWeight(
      input.person2Weight,
      input.person2Unit,
      'Person 2 weight',
      true,
    );
    if (p2.error) errors.person2Weight = p2.error;
    else p2Kg = p2.kg;
  }

  let customPercent: number | null = null;
  if (input.preferencePreset === 'custom') {
    const t = input.customPercent.trim();
    if (t === '') {
      errors.customPercent = 'Enter a preference percentage.';
    } else {
      const n = parseNumber(input.customPercent);
      if (n == null) {
        errors.customPercent = 'Enter a valid percentage.';
      } else if (n < MIN_PERCENT || n > MAX_PERCENT) {
        errors.customPercent = `Percentage must be ${MIN_PERCENT}–${MAX_PERCENT}%.`;
      } else {
        customPercent = n;
      }
    }
  }

  const percent = resolvePreferencePercent(
    input.preferencePreset,
    customPercent,
  );

  if (percent == null || !Number.isFinite(percent)) {
    if (!errors.customPercent) {
      errors.customPercent = 'Enter a valid percentage.';
    }
  }

  if (Object.keys(errors).length > 0 || p1.kg == null || percent == null) {
    return { errors, result: null };
  }

  if (input.mode === 'couple' && p2Kg == null) {
    return { errors, result: null };
  }

  const result = calculateWeightedBlanket({
    mode: input.mode,
    person1Kg: p1.kg,
    person2Kg: input.mode === 'couple' ? p2Kg : null,
    preferencePercent: percent,
  });

  return { errors: {}, result };
}
