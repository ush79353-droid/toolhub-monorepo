import { calculateConcreteStairs } from './calculation';
import type {
  ConcreteStairsFieldErrors,
  ConcreteStairsInput,
  ConcreteStairsResult,
} from './types';

export interface ConcreteStairsValidation {
  isValid: boolean;
  errors: ConcreteStairsFieldErrors;
  result: ConcreteStairsResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateConcreteStairsInput(
  input: ConcreteStairsInput,
): ConcreteStairsValidation {
  if (
    input.steps.trim() === '' &&
    input.treadCm.trim() === '' &&
    input.riseCm.trim() === ''
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ConcreteStairsFieldErrors = {};
  const pos = (
    key: keyof ConcreteStairsInput,
    raw: string,
    label: string,
  ): number | null => {
    const p = parseNum(raw);
    if (p.blank || p.invalid || p.value === null || !(p.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return null;
    }
    return p.value;
  };

  const stepsRaw = parseNum(input.steps);
  let steps: number | null = null;
  if (
    stepsRaw.blank ||
    stepsRaw.invalid ||
    stepsRaw.value === null ||
    !(stepsRaw.value > 0) ||
    !Number.isInteger(stepsRaw.value)
  ) {
    errors.steps = 'Enter a positive whole number of steps.';
  } else steps = stepsRaw.value;

  const treadCm = pos('treadCm', input.treadCm, 'tread run');
  const riseCm = pos('riseCm', input.riseCm, 'riser rise');
  const throatCm = pos('throatCm', input.throatCm, 'throat depth');
  const widthCm = pos('widthCm', input.widthCm, 'stair width');

  let nosingCm: number | undefined;
  let riserAngleDeg: number | undefined;
  if (input.angledRisers) {
    const nosing = parseNum(input.nosingCm);
    const angle = parseNum(input.riserAngleDeg);
    if (!nosing.blank) {
      if (nosing.invalid || nosing.value === null || nosing.value < 0) {
        errors.nosingCm = 'Enter a non-negative nosing depth.';
      } else nosingCm = nosing.value;
    }
    if (!angle.blank) {
      if (angle.invalid || angle.value === null) {
        errors.riserAngleDeg = 'Enter a valid riser angle.';
      } else riserAngleDeg = angle.value;
    }
    if (nosingCm === undefined && riserAngleDeg === undefined) {
      errors.form = 'Enter nosing depth or riser angle for angled risers.';
    }
  }

  const wasteParsed = parseNum(input.wastePct);
  let wastePct = 5;
  if (!wasteParsed.blank) {
    if (
      wasteParsed.invalid ||
      wasteParsed.value === null ||
      wasteParsed.value < 0
    ) {
      errors.wastePct = 'Enter a non-negative waste percent.';
    } else wastePct = wasteParsed.value;
  }

  if (
    Object.keys(errors).length > 0 ||
    steps === null ||
    treadCm === null ||
    riseCm === null ||
    throatCm === null ||
    widthCm === null
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateConcreteStairs({
      steps,
      treadCm,
      riseCm,
      angledRisers: input.angledRisers,
      nosingCm,
      riserAngleDeg,
      throatCm,
      widthCm,
      wastePct,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate stair concrete.',
      },
      result: null,
    };
  }
}
