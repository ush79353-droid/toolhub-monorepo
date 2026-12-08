import { calculateLogReduction } from './calculation';
import type {
  LogReductionFieldErrors,
  LogReductionInput,
  LogReductionResult,
} from './types';

export interface LogReductionValidation {
  isValid: boolean;
  errors: LogReductionFieldErrors;
  result: LogReductionResult | null;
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

export function validateLogReductionInput(
  input: LogReductionInput,
): LogReductionValidation {
  const im = parseNum(input.initialMantissa);
  const fm = parseNum(input.finalMantissa);
  const ie = parseNum(input.initialExponent);
  const fe = parseNum(input.finalExponent);

  if (im.blank && fm.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: LogReductionFieldErrors = {};
  if (im.blank || im.invalid || im.value === null || !(im.value > 0)) {
    errors.initialMantissa = 'Enter a positive initial CFU mantissa.';
  }
  if (fm.blank || fm.invalid || fm.value === null || !(fm.value > 0)) {
    errors.finalMantissa = 'Enter a positive final CFU mantissa.';
  }
  if (
    ie.blank ||
    ie.invalid ||
    ie.value === null ||
    !Number.isInteger(ie.value) ||
    ie.value < 0 ||
    ie.value > 20
  ) {
    errors.initialExponent = 'Choose an initial power of ten (0–20).';
  }
  if (
    fe.blank ||
    fe.invalid ||
    fe.value === null ||
    !Number.isInteger(fe.value) ||
    fe.value < 0 ||
    fe.value > 20
  ) {
    errors.finalExponent = 'Choose a final power of ten (0–20).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateLogReduction({
      initialMantissa: im.value!,
      initialExponent: ie.value!,
      finalMantissa: fm.value!,
      finalExponent: fe.value!,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
