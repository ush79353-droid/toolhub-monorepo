import { inputHasAnyValue, solveDensity } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type DensityFieldErrors,
  type DensityInput,
  type DensityMode,
  type DensityResult,
} from './types';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function parseRequired(
  raw: string,
  emptyMsg: string,
  invalidMsg: string,
): { ok: true; value: number } | { ok: false; error: string } {
  if (!isFilled(raw)) return { ok: false, error: emptyMsg };
  if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(raw.trim())) {
    return { ok: false, error: invalidMsg };
  }
  const n = Number(raw.trim());
  if (!Number.isFinite(n)) return { ok: false, error: invalidMsg };
  return { ok: true, value: n };
}

export function evaluateDensity(input: DensityInput): {
  errors: DensityFieldErrors;
  result: DensityResult | null;
  incomplete: boolean;
} {
  if (!inputHasAnyValue(input)) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: DensityFieldErrors = {};

  const needMass = input.mode === 'density' || input.mode === 'volume';
  const needVolume = input.mode === 'density' || input.mode === 'mass';
  const needDensity = input.mode === 'volume' || input.mode === 'mass';

  let massVal: number | undefined;
  let volumeVal: number | undefined;
  let densityVal: number | undefined;

  if (needMass) {
    const p = parseRequired(
      input.mass,
      'Please enter a valid mass.',
      'Please enter a valid mass.',
    );
    if (!p.ok) errors.mass = p.error;
    else if (!(p.value > 0)) errors.mass = 'Values must be greater than zero.';
    else massVal = p.value;
  }

  if (needVolume) {
    const p = parseRequired(
      input.volume,
      'Please enter a valid volume.',
      'Please enter a valid volume.',
    );
    if (!p.ok) errors.volume = p.error;
    else if (!(p.value > 0))
      errors.volume = 'Values must be greater than zero.';
    else volumeVal = p.value;
  }

  if (needDensity) {
    const p = parseRequired(
      input.density,
      'Please enter a valid density.',
      'Please enter a valid density.',
    );
    if (!p.ok) errors.density = p.error;
    else if (!(p.value > 0))
      errors.density = 'Values must be greater than zero.';
    else densityVal = p.value;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  try {
    const result = solveDensity({
      mode: input.mode,
      mass: massVal,
      massUnit: input.massUnit,
      volume: volumeVal,
      volumeUnit: input.volumeUnit,
      density: densityVal,
      densityUnit: input.densityUnit,
      resultMassUnit: input.resultMassUnit,
      resultVolumeUnit: input.resultVolumeUnit,
      resultDensityUnit: input.resultDensityUnit,
    });
    return { errors: {}, result, incomplete: false };
  } catch (err) {
    return {
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'These values cannot produce a valid result.',
      },
      result: null,
      incomplete: false,
    };
  }
}

export function resetDensityCalculator(
  mode: DensityMode = 'density',
): DensityInput {
  const d = createDefaultInput();
  return { ...d, mode };
}

export function clearDensityCalculator(mode: DensityMode): DensityInput {
  return createBlankInput(mode);
}
