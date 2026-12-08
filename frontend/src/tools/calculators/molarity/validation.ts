import {
  calculateMolarity,
  detectMissingVariable,
  inputHasAnyValue,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type MolarityFieldErrors,
  type MolarityInput,
  type MolarityResult,
} from './types';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function parseOptionalNumber(
  raw: string,
  label: string,
):
  | { ok: true; value: number | null }
  | { ok: false; error: string } {
  if (!isFilled(raw)) return { ok: true, value: null };
  if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(raw.trim())) {
    return {
      ok: false,
      error: `Please enter a valid numerical value for ${label}.`,
    };
  }
  const n = Number(raw.trim());
  if (!Number.isFinite(n)) {
    return {
      ok: false,
      error: `Please enter a valid numerical value for ${label}.`,
    };
  }
  return { ok: true, value: n };
}

export function evaluateMolarity(input: MolarityInput): {
  errors: MolarityFieldErrors;
  result: MolarityResult | null;
  incomplete: boolean;
} {
  if (!inputHasAnyValue(input)) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: MolarityFieldErrors = {};

  const massP = parseOptionalNumber(input.mass, 'mass');
  if (!massP.ok) errors.mass = massP.error;
  else if (massP.value != null && !(massP.value > 0)) {
    errors.mass = 'Mass must be greater than zero.';
  }

  const mwP = parseOptionalNumber(input.molecularWeight, 'molecular weight');
  if (!mwP.ok) errors.molecularWeight = mwP.error;
  else if (mwP.value != null && !(mwP.value > 0)) {
    errors.molecularWeight = 'Molecular weight must be greater than zero.';
  }

  const volP = parseOptionalNumber(input.volume, 'volume');
  if (!volP.ok) errors.volume = volP.error;
  else if (volP.value != null && !(volP.value > 0)) {
    errors.volume = 'Volume must be greater than zero.';
  }

  const concP = parseOptionalNumber(input.concentration, 'concentration');
  if (!concP.ok) errors.concentration = concP.error;
  else if (concP.value != null && !(concP.value > 0)) {
    errors.concentration = 'Concentration must be greater than zero.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const filled = {
    mass: massP.ok && massP.value != null,
    molecularWeight: mwP.ok && mwP.value != null,
    volume: volP.ok && volP.value != null,
    concentration: concP.ok && concP.value != null,
  };

  const detected = detectMissingVariable(filled);
  if (!detected.ok) {
    return {
      errors: { form: detected.error },
      result: null,
      incomplete: true,
    };
  }

  try {
    const result = calculateMolarity({
      calculated: detected.calculated,
      known: detected.known,
      mass: massP.ok && massP.value != null ? massP.value : undefined,
      massUnit: input.massUnit,
      molecularWeight:
        mwP.ok && mwP.value != null ? mwP.value : undefined,
      molecularWeightUnit: input.molecularWeightUnit,
      volume: volP.ok && volP.value != null ? volP.value : undefined,
      volumeUnit: input.volumeUnit,
      concentration:
        concP.ok && concP.value != null ? concP.value : undefined,
      concentrationUnit: input.concentrationUnit,
    });
    return { errors: {}, result, incomplete: false };
  } catch (err) {
    return {
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'These values cannot produce a valid molarity result.',
      },
      result: null,
      incomplete: false,
    };
  }
}

export function resetMolarityCalculator(): MolarityInput {
  return createDefaultInput();
}

export function clearMolarityCalculator(): MolarityInput {
  return createBlankInput();
}
