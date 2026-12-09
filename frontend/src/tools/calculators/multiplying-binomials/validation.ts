import { multiplyBinomials, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type MbFieldErrors,
  type MultiplyingBinomialsInput,
  type MultiplyingBinomialsResult,
} from './types';

export function evaluateMultiplyingBinomials(
  input: MultiplyingBinomialsInput,
): {
  errors: MbFieldErrors;
  result: MultiplyingBinomialsResult | null;
  incomplete: boolean;
} {
  if (
    !input.a1.trim() ||
    !input.b1.trim() ||
    !input.a2.trim() ||
    !input.b2.trim()
  ) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: MbFieldErrors = {};
  const a1 = parseNumber(input.a1);
  const b1 = parseNumber(input.b1);
  const a2 = parseNumber(input.a2);
  const b2 = parseNumber(input.b2);

  if (a1 == null) errors.a1 = 'Enter a valid coefficient a₁.';
  if (b1 == null) errors.b1 = 'Enter a valid constant b₁.';
  if (a2 == null) errors.a2 = 'Enter a valid coefficient a₂.';
  if (b2 == null) errors.b2 = 'Enter a valid constant b₂.';

  if (Object.keys(errors).length) {
    return { errors, result: null, incomplete: false };
  }

  return {
    errors: {},
    result: multiplyBinomials(a1!, b1!, a2!, b2!),
    incomplete: false,
  };
}

export function resetMultiplyingBinomialsCalculator(): MultiplyingBinomialsInput {
  return createDefaultInput();
}

export function clearMultiplyingBinomialsCalculator(): MultiplyingBinomialsInput {
  return createBlankInput();
}
