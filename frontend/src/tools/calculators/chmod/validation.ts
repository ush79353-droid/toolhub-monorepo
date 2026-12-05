import {
  convertBinaryToBits,
  convertOctalToBits,
  convertSymbolicToBits,
  convertSymbolicToBinary,
  convertSymbolicToOctal,
  generateChmodResult,
} from './calculation';
import type {
  ChmodFieldErrors,
  ChmodInput,
  ChmodResult,
} from './types';

export function evaluateChmod(input: ChmodInput): {
  errors: ChmodFieldErrors;
  result: ChmodResult | null;
} {
  const errors: ChmodFieldErrors = {};

  if (input.mode === 'find') {
    return {
      errors,
      result: generateChmodResult(
        input.user,
        input.group,
        input.other,
        input.setuid,
        input.setgid,
        input.sticky
      ),
    };
  }

  const raw = input.convertInput;
  if (raw.trim() === '') {
    return { errors, result: null };
  }

  if (input.mode === 'symbolic-to-octal') {
    const out = convertSymbolicToOctal(raw);
    if (typeof out === 'object') {
      errors.convertInput = out.error;
      return { errors, result: null };
    }
    const parsed = convertSymbolicToBits(raw);
    if (!parsed.ok) {
      errors.convertInput = parsed.error;
      return { errors, result: null };
    }
    return {
      errors,
      result: generateChmodResult(
        parsed.user,
        parsed.group,
        parsed.other,
        parsed.setuid,
        parsed.setgid,
        parsed.sticky
      ),
    };
  }

  if (input.mode === 'octal-to-symbolic') {
    const parsed = convertOctalToBits(raw);
    if (!parsed.ok) {
      errors.convertInput = parsed.error;
      return { errors, result: null };
    }
    return {
      errors,
      result: generateChmodResult(
        parsed.user,
        parsed.group,
        parsed.other,
        parsed.setuid,
        parsed.setgid,
        parsed.sticky
      ),
    };
  }

  if (input.mode === 'binary-to-symbolic') {
    const parsed = convertBinaryToBits(raw);
    if (!parsed.ok) {
      errors.convertInput = parsed.error;
      return { errors, result: null };
    }
    return {
      errors,
      result: generateChmodResult(
        parsed.user,
        parsed.group,
        parsed.other,
        false,
        false,
        false
      ),
    };
  }

  if (input.mode === 'symbolic-to-binary') {
    const out = convertSymbolicToBinary(raw);
    if (typeof out === 'object') {
      errors.convertInput = out.error;
      return { errors, result: null };
    }
    const parsed = convertSymbolicToBits(raw);
    if (!parsed.ok) {
      errors.convertInput = parsed.error;
      return { errors, result: null };
    }
    return {
      errors,
      result: generateChmodResult(
        parsed.user,
        parsed.group,
        parsed.other,
        parsed.setuid,
        parsed.setgid,
        parsed.sticky
      ),
    };
  }

  errors.form = 'Unknown mode.';
  return { errors, result: null };
}
