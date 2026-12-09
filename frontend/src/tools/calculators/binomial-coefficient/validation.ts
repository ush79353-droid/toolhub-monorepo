import {
  buildBinomialResult,
  MAX_N,
  parseNonNegativeInteger,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type BinomialCoefficientFieldErrors,
  type BinomialCoefficientInput,
  type BinomialCoefficientResult,
} from './types';

function integerFieldError(raw: string, label: string): string | undefined {
  const t = raw.trim();
  if (!t) return undefined;
  if (/[.]/.test(t) || /e/i.test(t)) {
    return `${label} must be a non-negative integer (decimals are not allowed).`;
  }
  if (/-/.test(t)) {
    return `${label} must be a non-negative integer.`;
  }
  if (!/^\d+$/.test(t.replace(/,/g, ''))) {
    return `Please enter a valid non-negative integer for ${label}.`;
  }
  const n = parseNonNegativeInteger(t);
  if (n == null) {
    return `${label} is too large or invalid.`;
  }
  return undefined;
}

export function evaluateBinomialCoefficient(
  input: BinomialCoefficientInput,
): {
  errors: BinomialCoefficientFieldErrors;
  result: BinomialCoefficientResult | null;
  incomplete: boolean;
} {
  const errors: BinomialCoefficientFieldErrors = {};
  const nErr = integerFieldError(input.n, 'n');
  const kErr = integerFieldError(input.k, 'k');
  if (nErr) errors.n = nErr;
  if (kErr) errors.k = kErr;

  if (errors.n || errors.k) {
    return { errors, result: null, incomplete: true };
  }

  const nFilled = Boolean(input.n.trim());
  const kFilled = Boolean(input.k.trim());
  if (!nFilled || !kFilled) {
    const soft: BinomialCoefficientFieldErrors = {};
    if (!nFilled && kFilled) soft.n = 'Please enter n.';
    if (!kFilled && nFilled) soft.k = 'Please enter k.';
    return { errors: soft, result: null, incomplete: true };
  }

  const n = parseNonNegativeInteger(input.n);
  const k = parseNonNegativeInteger(input.k);
  if (n == null || k == null) {
    return { errors, result: null, incomplete: true };
  }

  if (n > MAX_N) {
    return {
      errors: {
        n: `n must be at most ${MAX_N.toLocaleString()} for this calculator.`,
      },
      result: null,
      incomplete: false,
    };
  }
  if (k > MAX_N) {
    return {
      errors: {
        k: `k must be at most ${MAX_N.toLocaleString()} for this calculator.`,
      },
      result: null,
      incomplete: false,
    };
  }

  try {
    const result = buildBinomialResult(n, k);
    return { errors: {}, result, incomplete: false };
  } catch {
    return {
      errors: { form: 'Unable to calculate this binomial coefficient.' },
      result: null,
      incomplete: false,
    };
  }
}

export function resetBinomialCoefficientCalculator(): BinomialCoefficientInput {
  return createDefaultInput();
}

export function clearBinomialCoefficientCalculator(): BinomialCoefficientInput {
  return createBlankInput();
}
