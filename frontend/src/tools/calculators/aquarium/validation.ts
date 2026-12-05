import { calculateAquarium, toCm } from './calculation';
import {
  LENGTH_UNITS,
  VOLUME_UNITS,
  type AquariumFieldErrors,
  type AquariumInput,
  type AquariumResult,
  type LengthUnit,
  type VolumeUnit,
} from './types';

function parsePositive(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

function requirePositive(
  raw: string,
  emptyMsg: string,
  invalidMsg: string
): string | undefined {
  if (!raw.trim()) return emptyMsg;
  if (parsePositive(raw) == null) return invalidMsg;
  return undefined;
}

export function evaluateAquarium(input: AquariumInput): {
  errors: AquariumFieldErrors;
  result: AquariumResult | null;
} {
  const errors: AquariumFieldErrors = {};

  if (!(LENGTH_UNITS as readonly string[]).includes(input.lengthUnit)) {
    return { errors: { form: 'Select a valid length unit.' }, result: null };
  }
  if (!VOLUME_UNITS.some((v) => v.id === input.volumeUnit)) {
    return { errors: { form: 'Select a valid volume unit.' }, result: null };
  }

  const shape = input.shape;

  if (shape === 'rectangular' || shape === 'bow-front') {
    errors.length = requirePositive(
      input.length,
      'Enter length.',
      'Enter a positive length.'
    );
    errors.width = requirePositive(
      input.width,
      'Enter width.',
      'Enter a positive width.'
    );
    errors.height = requirePositive(
      input.height,
      'Enter height.',
      'Enter a positive height.'
    );
    if (shape === 'bow-front') {
      errors.bowDepth = requirePositive(
        input.bowDepth,
        'Enter bow depth (front bulge).',
        'Enter a positive bow depth.'
      );
      const W = parsePositive(input.width);
      const B = parsePositive(input.bowDepth);
      if (
        W != null &&
        B != null &&
        !errors.width &&
        !errors.bowDepth
      ) {
        const unit = input.lengthUnit as LengthUnit;
        if (toCm(B, unit) >= toCm(W, unit)) {
          errors.bowDepth =
            'Bow depth must be less than width (depth of the tank).';
        }
      }
    }
  } else if (shape === 'cube') {
    errors.side = requirePositive(
      input.side,
      'Enter side length.',
      'Enter a positive side length.'
    );
  } else if (
    shape === 'cylinder' ||
    shape === 'half-cylinder' ||
    shape === 'quarter-cylinder'
  ) {
    errors.radius = requirePositive(
      input.radius,
      'Enter radius.',
      'Enter a positive radius.'
    );
    errors.height = requirePositive(
      input.height,
      'Enter height.',
      'Enter a positive height.'
    );
  } else if (shape === 'corner-bow-front') {
    errors.cornerRadius = requirePositive(
      input.cornerRadius,
      'Enter corner radius.',
      'Enter a positive corner radius.'
    );
    errors.height = requirePositive(
      input.height,
      'Enter height.',
      'Enter a positive height.'
    );
  }

  // Drop undefined error keys
  for (const key of Object.keys(errors) as (keyof AquariumFieldErrors)[]) {
    if (errors[key] == null) delete errors[key];
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateAquarium({
        ...input,
        volumeUnit: input.volumeUnit as VolumeUnit,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current dimensions.' },
      result: null,
    };
  }
}
