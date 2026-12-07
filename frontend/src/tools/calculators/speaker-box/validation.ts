import { calculateSpeakerBox, lengthToMm, volumeToMm3 } from './calculation';
import {
  ASSEMBLY_TYPES,
  type AssemblyType,
  type SpeakerBoxFieldErrors,
  type SpeakerBoxInput,
  type SpeakerBoxResult,
} from './types';

const ASSEMBLY_IDS = new Set(ASSEMBLY_TYPES.map((a) => a.id));

function parsePositive(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

function parseNonNegativeOptional(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

export function validateSpeakerBoxInput(
  input: SpeakerBoxInput,
): SpeakerBoxFieldErrors {
  const errors: SpeakerBoxFieldErrors = {};

  if (!ASSEMBLY_IDS.has(input.assembly as AssemblyType)) {
    errors.form = 'Select a valid assembly type.';
  }

  if (parsePositive(input.height) == null) {
    errors.height = 'Enter a positive height.';
  }
  if (parsePositive(input.width) == null) {
    errors.width = 'Enter a positive width.';
  }
  if (parsePositive(input.depth) == null) {
    errors.depth = 'Enter a positive depth.';
  }
  if (parsePositive(input.thickness) == null) {
    errors.thickness = 'Enter a positive wall thickness.';
  }

  const h = parsePositive(input.height);
  const w = parsePositive(input.width);
  const d = parsePositive(input.depth);
  const t = parsePositive(input.thickness);
  if (h != null && w != null && d != null && t != null) {
    const hMm = lengthToMm(h, input.lengthUnit);
    const wMm = lengthToMm(w, input.lengthUnit);
    const dMm = lengthToMm(d, input.lengthUnit);
    const tMm = lengthToMm(t, input.lengthUnit);
    const minDim = Math.min(hMm, wMm, dMm);
    if (input.dimensionMode === 'external' && 2 * tMm >= minDim) {
      errors.thickness =
        'Thickness must leave a positive internal cavity (t < half of each external size).';
    }
  }

  if (input.hasDriver === 'yes' && input.driverDisplacement.trim()) {
    if (parseNonNegativeOptional(input.driverDisplacement) == null) {
      errors.driverDisplacement = 'Driver displacement must be ≥ 0.';
    }
  }
  if (input.ported === 'yes' && input.portDisplacement.trim()) {
    if (parseNonNegativeOptional(input.portDisplacement) == null) {
      errors.portDisplacement = 'Port displacement must be ≥ 0.';
    }
  }
  if (input.bracingDisplacement.trim()) {
    if (parseNonNegativeOptional(input.bracingDisplacement) == null) {
      errors.bracingDisplacement = 'Bracing displacement must be ≥ 0.';
    }
  }

  return errors;
}

export function hasSpeakerBoxErrors(errors: SpeakerBoxFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateSpeakerBox(input: SpeakerBoxInput): {
  errors: SpeakerBoxFieldErrors;
  result: SpeakerBoxResult | null;
} {
  const errors = validateSpeakerBoxInput(input);
  if (hasSpeakerBoxErrors(errors)) {
    return { errors, result: null };
  }
  try {
    const result = calculateSpeakerBox(input);
    // Extra check: displacements cannot exceed gross (also thrown in engine).
    const disp =
      result.driverMm3 + result.portMm3 + result.bracingMm3;
    if (disp >= result.grossVolumeMm3) {
      return {
        errors: {
          form: 'Total displacement must be less than gross internal volume.',
        },
        result: null,
      };
    }
    return { errors, result };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}

/** Exported for tests that build synthetic displacement mm³. */
export { volumeToMm3 };
