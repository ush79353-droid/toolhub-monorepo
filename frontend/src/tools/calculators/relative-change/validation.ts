import { buildRelativeChangeResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type RelativeChangeFieldErrors,
  type RelativeChangeInput,
  type RelativeChangeResult,
} from './types';

export function evaluateRelativeChange(input: RelativeChangeInput): {
  errors: RelativeChangeFieldErrors;
  result: RelativeChangeResult | null;
  incomplete: boolean;
} {
  const errors: RelativeChangeFieldErrors = {};
  const iRaw = input.initial;
  const fRaw = input.final;
  const initial = parseNumber(iRaw);
  const final = parseNumber(fRaw);

  if (iRaw.trim() && initial == null) {
    errors.initial = 'Please enter a valid numerical value.';
  }
  if (fRaw.trim() && final == null) {
    errors.final = 'Please enter a valid numerical value.';
  }

  const filled = Boolean(iRaw.trim() && fRaw.trim());
  if (errors.initial || errors.final) {
    return { errors, result: null, incomplete: !filled };
  }

  if (!filled) {
    const soft: RelativeChangeFieldErrors = {};
    if (!iRaw.trim() && fRaw.trim()) {
      soft.initial = 'Please enter the initial value.';
    }
    if (!fRaw.trim() && iRaw.trim()) {
      soft.final = 'Please enter the final value.';
    }
    return { errors: soft, result: null, incomplete: true };
  }
  if (initial == null || final == null) {
    return { errors, result: null, incomplete: true };
  }

  if (initial === 0) {
    return {
      errors: {
        initial:
          'Relative change cannot be calculated when the initial value is zero because division by zero is undefined.',
      },
      result: null,
      incomplete: false,
    };
  }

  const result = buildRelativeChangeResult({
    initial,
    final,
    precision: input.precision,
  });
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with these values.' },
      result: null,
      incomplete: false,
    };
  }
  return { errors: {}, result, incomplete: false };
}

export function resetRelativeChangeCalculator(): RelativeChangeInput {
  return createDefaultInput();
}

export function clearRelativeChangeCalculator(): RelativeChangeInput {
  return createBlankInput();
}
