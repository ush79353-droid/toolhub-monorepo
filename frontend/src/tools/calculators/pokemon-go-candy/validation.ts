import { calculatePokemonCandyResults } from './calculation';
import type {
  PgcFieldErrors,
  PokemonGoCandyInput,
  PokemonGoCandyResult,
} from './types';

const MAX = 1e12;

function parsePositiveInt(
  raw: string,
  label: string,
  errors: PgcFieldErrors,
  key: keyof PgcFieldErrors,
  opts: { allowZero?: boolean; minExclusive?: number }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (!Number.isInteger(n)) {
    errors[key] = `${label} must be a whole number.`;
    return null;
  }
  if (n < 0) {
    errors[key] = `${label} cannot be negative.`;
    return null;
  }
  if (opts.minExclusive != null && !(n > opts.minExclusive)) {
    errors[key] = `${label} must be greater than ${opts.minExclusive}.`;
    return null;
  }
  if (!opts.allowZero && n === 0 && opts.minExclusive == null) {
    errors[key] = `${label} must be greater than zero.`;
    return null;
  }
  if (n > MAX) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

export function evaluatePokemonGoCandy(input: PokemonGoCandyInput): {
  errors: PgcFieldErrors;
  result: PokemonGoCandyResult | null;
} {
  const errors: PgcFieldErrors = {};

  const required = parsePositiveInt(
    input.candyRequired,
    'candy required to evolve',
    errors,
    'candyRequired',
    { minExclusive: 0 }
  );

  const available = parsePositiveInt(
    input.candyAvailable,
    'candy you have',
    errors,
    'candyAvailable',
    { allowZero: true }
  );

  if (required == null || available == null) {
    return { errors, result: null };
  }

  return {
    errors,
    result: calculatePokemonCandyResults(
      required,
      available,
      input.luckyEgg
    ),
  };
}
