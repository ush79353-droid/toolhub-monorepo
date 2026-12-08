import {
  calculateEtHorsepower,
  calculateTrapHorsepower,
  etHasAnyValue,
  trapHasAnyValue,
} from './calculation';
import {
  createBlankEtInput,
  createBlankTrapInput,
  createDefaultEtInput,
  createDefaultTrapInput,
  type EtFieldErrors,
  type EtInput,
  type EtResult,
  type TrapFieldErrors,
  type TrapInput,
  type TrapResult,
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

export function evaluateEt(input: EtInput): {
  errors: EtFieldErrors;
  result: EtResult | null;
  incomplete: boolean;
} {
  if (!etHasAnyValue(input)) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: EtFieldErrors = {};
  const weightP = parseRequired(
    input.weight,
    'Please enter a valid vehicle weight.',
    'Please enter a valid vehicle weight.',
  );
  if (!weightP.ok) errors.weight = weightP.error;
  else if (!(weightP.value > 0))
    errors.weight = 'Values must be within the supported calculation range.';

  const etP = parseRequired(
    input.et,
    'Please enter a valid elapsed time.',
    'Please enter a valid elapsed time.',
  );
  if (!etP.ok) errors.et = etP.error;
  else if (!(etP.value > 0))
    errors.et = 'Values must be within the supported calculation range.';

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  try {
    const result = calculateEtHorsepower({
      weight: weightP.ok ? weightP.value : 0,
      weightUnit: input.weightUnit,
      et: etP.ok ? etP.value : 0,
      timeUnit: input.timeUnit,
    });
    return { errors: {}, result, incomplete: false };
  } catch (err) {
    return {
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'These values cannot produce a valid horsepower estimate.',
      },
      result: null,
      incomplete: false,
    };
  }
}

export function evaluateTrap(input: TrapInput): {
  errors: TrapFieldErrors;
  result: TrapResult | null;
  incomplete: boolean;
} {
  if (!trapHasAnyValue(input)) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: TrapFieldErrors = {};
  const weightP = parseRequired(
    input.weight,
    'Please enter a valid vehicle weight.',
    'Please enter a valid vehicle weight.',
  );
  if (!weightP.ok) errors.weight = weightP.error;
  else if (!(weightP.value > 0))
    errors.weight = 'Values must be within the supported calculation range.';

  const speedP = parseRequired(
    input.speed,
    'Please enter a valid trap speed.',
    'Please enter a valid trap speed.',
  );
  if (!speedP.ok) errors.speed = speedP.error;
  else if (!(speedP.value > 0))
    errors.speed = 'Values must be within the supported calculation range.';

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  try {
    const result = calculateTrapHorsepower({
      weight: weightP.ok ? weightP.value : 0,
      weightUnit: input.weightUnit,
      speed: speedP.ok ? speedP.value : 0,
      speedUnit: input.speedUnit,
    });
    return { errors: {}, result, incomplete: false };
  } catch (err) {
    return {
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'These values cannot produce a valid horsepower estimate.',
      },
      result: null,
      incomplete: false,
    };
  }
}

export function resetEtCalculator(): EtInput {
  return createDefaultEtInput();
}

export function clearEtCalculator(): EtInput {
  return createBlankEtInput();
}

export function resetTrapCalculator(): TrapInput {
  return createDefaultTrapInput();
}

export function clearTrapCalculator(): TrapInput {
  return createBlankTrapInput();
}
