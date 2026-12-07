import { ISBASH_C } from './types';
import { calculateRipRap } from './calculation';
import type { RipRapFieldErrors, RipRapInput, RipRapResult } from './types';

export interface RipRapValidation {
  isValid: boolean;
  errors: RipRapFieldErrors;
  result: RipRapResult | null;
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

export function validateRipRapInput(input: RipRapInput): RipRapValidation {
  const needSize = input.mode === 'd50' || input.mode === 'both';
  const needVol = input.mode === 'volume' || input.mode === 'both';

  const V = parseNum(input.velocityMs);
  const D = parseNum(input.d50Cm);
  const A = parseNum(input.areaM2);

  if (needSize && V.blank && D.blank && !needVol) {
    return { isValid: false, errors: {}, result: null };
  }
  if (needVol && A.blank && !needSize) {
    return { isValid: false, errors: {}, result: null };
  }
  if (needSize && needVol && V.blank && D.blank && A.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RipRapFieldErrors = {};
  const requirePos = (
    key: keyof RipRapInput,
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

  const g = requirePos('gravityMs2', parseNum(input.gravityMs2), 'gravity');
  const specificGravity = parseNum(input.specificGravity);
  let S: number | null = null;
  if (
    specificGravity.blank ||
    specificGravity.invalid ||
    specificGravity.value === null ||
    !(specificGravity.value > 1)
  ) {
    errors.specificGravity = 'Enter specific gravity greater than 1.';
  } else {
    S = specificGravity.value;
  }

  let velocityMs: number | null = null;
  let d50M: number | null = null;
  if (needSize) {
    if (!V.blank) {
      velocityMs = requirePos('velocityMs', V, 'water velocity');
    }
    if (!D.blank) {
      const cm = requirePos('d50Cm', D, 'D50');
      d50M = cm == null ? null : cm / 100;
    }
    if (V.blank && D.blank) {
      errors.velocityMs = 'Enter water velocity or D50.';
    }
  }

  let areaM2: number | null = null;
  let depthM: number | null = null;
  let densityKgM3: number | null = null;
  let wastePct = 0;
  if (needVol) {
    areaM2 = requirePos('areaM2', A, 'area');
    depthM = requirePos('depthM', parseNum(input.depthM), 'depth');
    densityKgM3 = requirePos(
      'densityKgM3',
      parseNum(input.densityKgM3),
      'density',
    );
    const w = parseNum(input.wastePct);
    if (w.blank) {
      wastePct = 0;
    } else if (w.invalid || w.value === null || w.value < 0) {
      errors.wastePct = 'Enter a non-negative waste percent.';
    } else {
      wastePct = w.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRipRap({
      mode: input.mode,
      velocityMs,
      d50M,
      g: g!,
      c: ISBASH_C[input.isbash],
      specificGravity: S!,
      areaM2,
      depthM,
      densityKgM3,
      wastePct,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate rip rap.',
      },
      result: null,
    };
  }
}
