import {
  multiplyGeneralBinomials,
  multiplyLinearBinomials,
  parseNumber,
  reverseFoil,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type FoilFieldErrors,
  type FoilInput,
  type FoilResult,
} from './types';

export function evaluateFoil(input: FoilInput): {
  errors: FoilFieldErrors;
  result: FoilResult | null;
  incomplete: boolean;
} {
  const errors: FoilFieldErrors = {};

  if (input.mode === 'linear') {
    const fields = [
      ['a', input.a],
      ['b', input.b],
      ['c', input.c],
      ['d', input.d],
    ] as const;
    let anyEmpty = false;
    const vals: Record<'a' | 'b' | 'c' | 'd', number | null> = {
      a: null,
      b: null,
      c: null,
      d: null,
    };
    for (const [key, raw] of fields) {
      if (!raw.trim()) {
        anyEmpty = true;
        continue;
      }
      const n = parseNumber(raw);
      if (n == null) errors[key] = 'Enter a valid number.';
      else vals[key] = n;
    }
    if (Object.keys(errors).length) {
      return { errors, result: null, incomplete: true };
    }
    if (anyEmpty) return { errors: {}, result: null, incomplete: true };
    return {
      errors: {},
      result: multiplyLinearBinomials(vals.a!, vals.b!, vals.c!, vals.d!),
      incomplete: false,
    };
  }

  if (input.mode === 'general') {
    if (!input.expr1.trim() || !input.expr2.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    const out = multiplyGeneralBinomials(input.expr1, input.expr2);
    if ('error' in out) {
      return {
        errors: { form: out.error },
        result: null,
        incomplete: false,
      };
    }
    return { errors: {}, result: out, incomplete: false };
  }

  // reverse
  const fields = [
    ['revA', input.revA],
    ['revB', input.revB],
    ['revC', input.revC],
  ] as const;
  let anyEmpty = false;
  const vals: { a: number | null; b: number | null; c: number | null } = {
    a: null,
    b: null,
    c: null,
  };
  for (const [key, raw] of fields) {
    if (!raw.trim()) {
      anyEmpty = true;
      continue;
    }
    const n = parseNumber(raw);
    if (n == null) errors[key] = 'Enter a valid number.';
    else if (key === 'revA') vals.a = n;
    else if (key === 'revB') vals.b = n;
    else vals.c = n;
  }
  if (Object.keys(errors).length) {
    return { errors, result: null, incomplete: true };
  }
  if (anyEmpty) return { errors: {}, result: null, incomplete: true };
  if (vals.a === 0) {
    return {
      errors: {
        revA: 'a cannot be 0 for a quadratic trinomial.',
      },
      result: null,
      incomplete: false,
    };
  }
  return {
    errors: {},
    result: reverseFoil(vals.a!, vals.b!, vals.c!),
    incomplete: false,
  };
}

export function resetFoilCalculator(): FoilInput {
  return createDefaultInput();
}

export function clearFoilCalculator(): FoilInput {
  return createBlankInput();
}
