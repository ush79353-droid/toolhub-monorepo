import { calculateMass, inputHasAnyValue } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type MassFieldErrors,
  type MassInput,
  type MassResult,
} from './types';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function parseRequiredNumber(
  raw: string,
  emptyMessage: string,
  invalidMessage: string,
): { ok: true; value: number } | { ok: false; error: string } {
  if (!isFilled(raw)) return { ok: false, error: emptyMessage };
  if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(raw.trim())) {
    return { ok: false, error: invalidMessage };
  }
  const n = Number(raw.trim());
  if (!Number.isFinite(n)) {
    return { ok: false, error: invalidMessage };
  }
  return { ok: true, value: n };
}

export function evaluateMass(input: MassInput): {
  errors: MassFieldErrors;
  result: MassResult | null;
  incomplete: boolean;
} {
  if (!inputHasAnyValue(input)) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: MassFieldErrors = {};

  const densityP = parseRequiredNumber(
    input.density,
    'Please enter a density value.',
    'Density must be a valid positive number.',
  );
  if (!densityP.ok) {
    errors.density = densityP.error;
  } else if (!(densityP.value > 0)) {
    errors.density = 'Values must be greater than zero.';
  }

  const volumeP = parseRequiredNumber(
    input.volume,
    'Please enter a volume value.',
    'Volume must be a valid positive number.',
  );
  if (!volumeP.ok) {
    errors.volume = volumeP.error;
  } else if (!(volumeP.value > 0)) {
    errors.volume = 'Values must be greater than zero.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  if (!densityP.ok || !volumeP.ok) {
    return { errors, result: null, incomplete: true };
  }

  try {
    const result = calculateMass({
      density: densityP.value,
      densityUnit: input.densityUnit,
      volume: volumeP.value,
      volumeUnit: input.volumeUnit,
      massUnit: input.massUnit,
    });
    return { errors: {}, result, incomplete: false };
  } catch (err) {
    return {
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'These values cannot produce a valid mass.',
      },
      result: null,
      incomplete: false,
    };
  }
}

export function resetMassCalculator(): MassInput {
  return createDefaultInput();
}

export function clearMassCalculator(): MassInput {
  return createBlankInput();
}
