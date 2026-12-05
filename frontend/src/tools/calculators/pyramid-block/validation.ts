import { generatePyramidResult } from './calculation';
import { MAX_BASE } from './types';
import type {
  PbFieldErrors,
  PyramidBlockInput,
  PyramidBlockResult,
} from './types';

function parsePositiveInt(
  raw: string,
  label: string,
  errors: PbFieldErrors,
  key: keyof PbFieldErrors,
  opts?: { max?: number; optional?: boolean; allowEmpty?: boolean }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (opts?.optional || opts?.allowEmpty) return null;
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
  if (n < 1) {
    errors[key] = `${label} must be ≥ 1.`;
    return null;
  }
  if (opts?.max != null && n > opts.max) {
    errors[key] = `${label} must be ≤ ${opts.max}.`;
    return null;
  }
  return n;
}

function parseNonNegInt(
  raw: string,
  label: string,
  errors: PbFieldErrors,
  key: keyof PbFieldErrors,
  optional: boolean
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (optional) return null;
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || !Number.isInteger(n) || n < 0) {
    errors[key] = `${label} must be a whole number ≥ 0.`;
    return null;
  }
  if (n > 1e12) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

export function evaluatePyramidBlock(input: PyramidBlockInput): {
  errors: PbFieldErrors;
  result: PyramidBlockResult | null;
} {
  const errors: PbFieldErrors = {};

  const baseSide = parsePositiveInt(
    input.baseSide,
    'blocks in base (per side)',
    errors,
    'baseSide',
    { max: MAX_BASE }
  );
  const height = parsePositiveInt(
    input.height,
    'height (number of tiers)',
    errors,
    'height',
    { max: MAX_BASE }
  );

  const nthRaw = input.nthTier.trim();
  let nthTier: number | null = null;
  if (nthRaw !== '') {
    nthTier = parsePositiveInt(
      input.nthTier,
      'nth tier',
      errors,
      'nthTier',
      { max: MAX_BASE }
    );
  }

  const inventory = parseNonNegInt(
    input.inventory,
    'inventory blocks',
    errors,
    'inventory',
    true
  );

  if (baseSide == null || height == null || Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const generated = generatePyramidResult({
    baseSide,
    height,
    nthTier,
    inventory,
  });

  if ('error' in generated) {
    errors.form = generated.error;
    return { errors, result: null };
  }

  return { errors, result: generated };
}
