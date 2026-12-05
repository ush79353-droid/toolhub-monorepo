import {
  calculateComputerScienceParity,
  calculateMathematicsParity,
  decimalAbsToBinary,
  isBinaryDigits,
  parseDecimalInteger,
} from './calculation';
import type {
  ParityFieldErrors,
  ParityInput,
  ParityResult,
} from './types';
import { MAX_BINARY_LENGTH, MAX_DECIMAL_DIGITS } from './types';

export function evaluateParity(input: ParityInput): {
  errors: ParityFieldErrors;
  result: ParityResult | null;
} {
  const errors: ParityFieldErrors = {};
  const raw = input.number.trim();

  if (!raw) {
    return {
      errors: { number: 'Enter a number.' },
      result: null,
    };
  }

  if (input.parityType === 'mathematics') {
    if (input.numberBase === '10') {
      if (/[./]/.test(raw) || /e/i.test(raw)) {
        errors.number =
          'Enter a whole integer. Fractions are neither even nor odd.';
        return { errors, result: null };
      }
      const digits = raw.replace(/^-/, '');
      if (digits.length > MAX_DECIMAL_DIGITS) {
        errors.number = `Integer may have at most ${MAX_DECIMAL_DIGITS} digits.`;
        return { errors, result: null };
      }
      const value = parseDecimalInteger(raw);
      if (value == null) {
        errors.number = 'Enter a valid integer (optional leading minus).';
        return { errors, result: null };
      }
      return {
        errors,
        result: calculateMathematicsParity({
          numberBase: '10',
          raw,
          value,
        }),
      };
    }

    // Base 2 mathematics: interpret bits as unsigned BigInt, then even/odd.
    const bits = raw.replace(/\s+/g, '');
    if (!isBinaryDigits(bits)) {
      errors.number = 'Binary input may contain only digits 0 and 1.';
      return { errors, result: null };
    }
    if (bits.length > MAX_BINARY_LENGTH) {
      errors.number = `Binary value must be at most ${MAX_BINARY_LENGTH} bits.`;
      return { errors, result: null };
    }
    let value: bigint;
    try {
      value = BigInt(`0b${bits}`);
    } catch {
      errors.number = 'Unable to interpret this binary integer.';
      return { errors, result: null };
    }
    return {
      errors,
      result: calculateMathematicsParity({
        numberBase: '2',
        raw: bits,
        value,
      }),
    };
  }

  // Computer science mode
  if (input.numberBase === '2') {
    const bits = raw.replace(/\s+/g, '');
    if (!isBinaryDigits(bits)) {
      errors.number = 'Binary input may contain only digits 0 and 1.';
      return { errors, result: null };
    }
    if (bits.length > MAX_BINARY_LENGTH) {
      errors.number = `Binary message must be at most ${MAX_BINARY_LENGTH} bits.`;
      return { errors, result: null };
    }
    return {
      errors,
      result: calculateComputerScienceParity({
        numberBase: '2',
        raw: bits,
        binary: bits,
      }),
    };
  }

  // CS + decimal: convert |n| to binary, count 1s
  if (/[./]/.test(raw) || /e/i.test(raw)) {
    errors.number = 'Enter a whole integer for decimal bit-count parity.';
    return { errors, result: null };
  }
  const digits = raw.replace(/^-/, '');
  if (digits.length > MAX_DECIMAL_DIGITS) {
    errors.number = `Integer may have at most ${MAX_DECIMAL_DIGITS} digits.`;
    return { errors, result: null };
  }
  const value = parseDecimalInteger(raw);
  if (value == null) {
    errors.number = 'Enter a valid integer (optional leading minus).';
    return { errors, result: null };
  }
  const binary = decimalAbsToBinary(value);
  return {
    errors,
    result: calculateComputerScienceParity({
      numberBase: '10',
      raw,
      binary,
    }),
  };
}
