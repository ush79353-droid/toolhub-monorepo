import { generateKdResult } from './calculation';
import type { KdFieldErrors, KdInput, KdResult } from './types';

function parseCount(
  raw: string,
  label: string,
  errors: KdFieldErrors,
  key: keyof KdFieldErrors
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
  if (n > 1e12) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

export function evaluateKd(input: KdInput): {
  errors: KdFieldErrors;
  result: KdResult | null;
} {
  const errors: KdFieldErrors = {};

  const kills = parseCount(input.kills, 'kills', errors, 'kills');
  const deaths = parseCount(input.deaths, 'deaths', errors, 'deaths');
  const assists = parseCount(input.assists, 'assists', errors, 'assists');

  let targetKd: number | null = null;
  const targetRaw = input.targetKd.trim().replace(/,/g, '');
  if (targetRaw !== '') {
    const t = Number(targetRaw);
    if (!Number.isFinite(t) || t < 0) {
      errors.targetKd = 'Target KD must be a non-negative number.';
    } else if (t > 1e6) {
      errors.targetKd = 'Target KD is too large.';
    } else {
      targetKd = t;
    }
  }

  if (
    kills == null ||
    deaths == null ||
    assists == null ||
    Object.keys(errors).length > 0
  ) {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateKdResult({ kills, deaths, assists, targetKd }),
  };
}
