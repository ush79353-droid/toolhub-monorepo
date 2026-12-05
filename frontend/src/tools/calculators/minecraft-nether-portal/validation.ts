import {
  generateBlocksResult,
  generateCoordinateResult,
} from './calculation';
import type {
  MinecraftNetherPortalInput,
  MinecraftNetherPortalResult,
  NpFieldErrors,
} from './types';

const COORD_MAX = 3e7;

function parseNum(
  raw: string,
  label: string,
  errors: NpFieldErrors,
  key: keyof NpFieldErrors,
  opts?: { integer?: boolean; min?: number; allowNegative?: boolean }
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
  if (opts?.integer && !Number.isInteger(n)) {
    errors[key] = `${label} must be a whole number.`;
    return null;
  }
  if (opts?.allowNegative === false && n < 0) {
    errors[key] = `${label} cannot be negative.`;
    return null;
  }
  if (opts?.min != null && n < opts.min) {
    errors[key] = `${label} must be ≥ ${opts.min}.`;
    return null;
  }
  if (Math.abs(n) > COORD_MAX) {
    errors[key] = `${label} is outside a plausible Minecraft range.`;
    return null;
  }
  return n;
}

export function evaluateNetherPortal(input: MinecraftNetherPortalInput): {
  errors: NpFieldErrors;
  result: MinecraftNetherPortalResult | null;
} {
  const errors: NpFieldErrors = {};

  if (input.mode === 'blocks') {
    const distance = parseNum(
      input.distance,
      'horizontal distance',
      errors,
      'distance',
      { min: 0, allowNegative: false }
    );
    if (distance == null) return { errors, result: null };
    return {
      errors,
      result: generateBlocksResult(distance, input.direction),
    };
  }

  const x = parseNum(input.x, 'X', errors, 'x');
  const y = parseNum(input.y, 'Y', errors, 'y');
  const z = parseNum(input.z, 'Z', errors, 'z');

  if (x == null || y == null || z == null) {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateCoordinateResult(x, y, z, input.direction),
  };
}
