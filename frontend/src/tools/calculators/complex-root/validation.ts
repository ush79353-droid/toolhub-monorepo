import {
  calculateComplexRoots,
  parseNumber,
  polarToCartesian,
  toRadians,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  MAX_ROOT_DEGREE,
  type ComplexRootFieldErrors,
  type ComplexRootInput,
  type ComplexRootResult,
} from './types';

export function evaluateComplexRoot(input: ComplexRootInput): {
  errors: ComplexRootFieldErrors;
  result: ComplexRootResult | null;
  incomplete: boolean;
} {
  const errors: ComplexRootFieldErrors = {};
  const precision = input.setPrecision ? input.precision : 4;

  const nRaw = input.n.trim();
  if (!nRaw) {
    return { errors: {}, result: null, incomplete: true };
  }
  const nVal = parseNumber(input.n);
  if (nVal == null || !Number.isInteger(nVal) || nVal < 1) {
    errors.n = 'Enter a positive integer for the root degree.';
  } else if (nVal > MAX_ROOT_DEGREE) {
    errors.n = `Root degree must be at most ${MAX_ROOT_DEGREE}.`;
  }

  let re = 0;
  let im = 0;

  if (input.inputForm === 'cartesian') {
    const aEmpty = !input.a.trim();
    const bEmpty = !input.b.trim();
    if (aEmpty && bEmpty) {
      if (errors.n) return { errors, result: null, incomplete: true };
      return { errors: {}, result: null, incomplete: true };
    }
    const a = aEmpty ? 0 : parseNumber(input.a);
    const b = bEmpty ? 0 : parseNumber(input.b);
    if (!aEmpty && a == null) errors.a = 'Please enter a valid real part.';
    if (!bEmpty && b == null) errors.b = 'Please enter a valid imaginary part.';
    if (errors.a || errors.b || errors.n) {
      return { errors, result: null, incomplete: true };
    }
    re = a!;
    im = b!;
  } else {
    const rEmpty = !input.r.trim();
    const thEmpty = !input.theta.trim();
    if (rEmpty || thEmpty) {
      if (errors.n) return { errors, result: null, incomplete: true };
      return { errors: {}, result: null, incomplete: true };
    }
    const r = parseNumber(input.r);
    const th = parseNumber(input.theta);
    if (r == null) errors.r = 'Please enter a valid magnitude.';
    else if (r < 0) errors.r = 'Magnitude must be nonnegative.';
    if (th == null) errors.theta = 'Please enter a valid argument.';
    if (errors.r || errors.theta || errors.n) {
      return { errors, result: null, incomplete: true };
    }
    const cart = polarToCartesian(r!, toRadians(th!, input.angleUnit));
    re = cart.re;
    im = cart.im;
  }

  if (errors.n) {
    return { errors, result: null, incomplete: true };
  }

  const result = calculateComplexRoots({
    re,
    im,
    n: nVal!,
    outputForm: input.outputForm,
    precision,
    angleUnit: input.angleUnit,
  });

  return { errors: {}, result, incomplete: false };
}

export function resetComplexRootCalculator(): ComplexRootInput {
  return createDefaultInput();
}

export function clearComplexRootCalculator(): ComplexRootInput {
  return createBlankInput();
}
