import {
  calculateObservationRay,
  generateEndPortalResult,
} from './calculation';
import type {
  EpFieldErrors,
  MinecraftEndPortalInput,
  MinecraftEndPortalResult,
  Observation,
  ObservationInput,
} from './types';

const COORD_MAX = 3e7;

function parseCoord(
  raw: string,
  label: string,
  errors: EpFieldErrors,
  key: keyof EpFieldErrors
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
  if (Math.abs(n) > COORD_MAX) {
    errors[key] = `${label} is outside a plausible Minecraft range.`;
    return null;
  }
  return n;
}

function parseAngle(
  raw: string,
  label: string,
  errors: EpFieldErrors,
  key: keyof EpFieldErrors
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
  return n;
}

function parseObservation(
  input: ObservationInput,
  prefix: 'obs1' | 'obs2' | 'obs3',
  errors: EpFieldErrors,
  required: boolean
): Observation | null {
  const xKey = `${prefix}x` as keyof EpFieldErrors;
  const zKey = `${prefix}z` as keyof EpFieldErrors;
  const aKey = `${prefix}angle` as keyof EpFieldErrors;

  const blank =
    input.x.trim() === '' &&
    input.z.trim() === '' &&
    input.angleDeg.trim() === '';

  if (!required && blank) return null;

  const x = parseCoord(input.x, `${prefix} X`, errors, xKey);
  const z = parseCoord(input.z, `${prefix} Z`, errors, zKey);
  const angle = parseAngle(
    input.angleDeg,
    `${prefix} throw direction`,
    errors,
    aKey
  );

  if (x == null || z == null || angle == null) return null;
  return calculateObservationRay(x, z, angle);
}

export function evaluateEndPortal(input: MinecraftEndPortalInput): {
  errors: EpFieldErrors;
  result: MinecraftEndPortalResult | null;
} {
  const errors: EpFieldErrors = {};

  const o1 = parseObservation(input.obs1, 'obs1', errors, true);
  const o2 = parseObservation(input.obs2, 'obs2', errors, true);

  let o3: Observation | null = null;
  if (input.useObs3) {
    o3 = parseObservation(input.obs3, 'obs3', errors, true);
  }

  if (o1 == null || o2 == null || Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (input.useObs3 && o3 == null) {
    return { errors, result: null };
  }

  const samePoint =
    o1.x === o2.x &&
    o1.z === o2.z &&
    (!o3 || (o3.x === o1.x && o3.z === o1.z));
  if (samePoint) {
    errors.form =
      'Observations need distinct positions. Move at least several dozen blocks sideways before the next throw.';
    return { errors, result: null };
  }

  if (input.useObs3 && o3) {
    const generated = generateEndPortalResult([o1, o2, o3], 'three-ray-ls');
    if ('error' in generated) {
      errors.form = generated.error;
      return { errors, result: null };
    }
    return { errors, result: generated };
  }

  const generated = generateEndPortalResult([o1, o2], 'two-ray');
  if ('error' in generated) {
    errors.form = generated.error;
    return { errors, result: null };
  }
  return { errors, result: generated };
}
