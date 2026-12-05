import { generateMinecraftCircle } from './calculation';
import { MAX_DIAMETER } from './types';
import type {
  McFieldErrors,
  MinecraftCircleInput,
  MinecraftCircleResult,
} from './types';

function parsePositiveInt(
  raw: string,
  label: string,
  errors: McFieldErrors,
  key: keyof McFieldErrors,
  opts: { min: number; max: number }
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
  if (n < opts.min) {
    errors[key] = `${label} must be ≥ ${opts.min}.`;
    return null;
  }
  if (n > opts.max) {
    errors[key] = `${label} must be ≤ ${opts.max}.`;
    return null;
  }
  return n;
}

export function evaluateMinecraftCircle(input: MinecraftCircleInput): {
  errors: McFieldErrors;
  result: MinecraftCircleResult | null;
} {
  const errors: McFieldErrors = {};

  const diameter = parsePositiveInt(
    input.diameter,
    'diameter',
    errors,
    'diameter',
    { min: 1, max: MAX_DIAMETER }
  );

  const thickness = parsePositiveInt(
    input.thickness,
    'thickness',
    errors,
    'thickness',
    { min: 1, max: MAX_DIAMETER }
  );

  if (diameter == null || thickness == null) {
    return { errors, result: null };
  }

  if (thickness > Math.ceil(diameter / 2)) {
    errors.thickness = `Thickness cannot exceed ${Math.ceil(diameter / 2)} for diameter ${diameter} (would exceed the circle radius).`;
    return { errors, result: null };
  }

  return {
    errors,
    result: generateMinecraftCircle(diameter, thickness),
  };
}
