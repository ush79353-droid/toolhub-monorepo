import { buildGammaResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type GammaFieldErrors,
  type GammaInput,
  type GammaResult,
} from './types';

export function evaluateGamma(input: GammaInput): {
  errors: GammaFieldErrors;
  result: GammaResult | null;
  incomplete: boolean;
} {
  const errors: GammaFieldErrors = {};

  if (input.mode === 'real') {
    if (!input.x.trim()) {
      return { errors: {}, result: null, incomplete: true };
    }
    const x = parseNumber(input.x);
    if (x == null) {
      return {
        errors: { x: 'Enter a valid real number (or fraction like 1/2).' },
        result: null,
        incomplete: false,
      };
    }
    return {
      errors: {},
      result: buildGammaResult('real', { re: x, im: 0 }, input.precision),
      incomplete: false,
    };
  }

  let anyEmpty = false;
  if (!input.re.trim()) anyEmpty = true;
  if (!input.im.trim()) anyEmpty = true;

  const re = input.re.trim() ? parseNumber(input.re) : null;
  const im = input.im.trim() ? parseNumber(input.im) : null;

  if (input.re.trim() && re == null) {
    errors.re = 'Enter a valid real part.';
  }
  if (input.im.trim() && im == null) {
    errors.im = 'Enter a valid imaginary part.';
  }
  if (Object.keys(errors).length) {
    return { errors, result: null, incomplete: true };
  }
  if (anyEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }

  return {
    errors: {},
    result: buildGammaResult(
      'complex',
      { re: re!, im: im! },
      input.precision,
    ),
    incomplete: false,
  };
}

export function resetGammaCalculator(): GammaInput {
  return createDefaultInput();
}

export function clearGammaCalculator(): GammaInput {
  return createBlankInput();
}
