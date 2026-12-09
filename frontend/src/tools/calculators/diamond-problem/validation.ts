import {
  parseNumber,
  solveOneFactor,
  solveProductSum,
  solveTwoFactors,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type DiamondProblemFieldErrors,
  type DiamondProblemInput,
  type DiamondProblemResult,
} from './types';

export function evaluateDiamondProblem(input: DiamondProblemInput): {
  errors: DiamondProblemFieldErrors;
  result: DiamondProblemResult | null;
  incomplete: boolean;
} {
  const errors: DiamondProblemFieldErrors = {};

  if (input.mode === 'two-factors') {
    const aEmpty = !input.factorA.trim();
    const bEmpty = !input.factorB.trim();
    if (aEmpty || bEmpty) {
      return { errors: {}, result: null, incomplete: true };
    }
    const a = parseNumber(input.factorA);
    const b = parseNumber(input.factorB);
    if (a == null) errors.factorA = 'Please enter a valid Factor A.';
    if (b == null) errors.factorB = 'Please enter a valid Factor B.';
    if (errors.factorA || errors.factorB) {
      return { errors, result: null, incomplete: true };
    }
    const out = solveTwoFactors(a!, b!);
    if (!out.ok) return { errors: { form: out.error }, result: null, incomplete: false };
    return { errors: {}, result: out.result, incomplete: false };
  }

  if (input.mode === 'one-factor') {
    const kEmpty = !input.knownFactor.trim();
    const vEmpty = !input.productOrSum.trim();
    if (kEmpty || vEmpty) {
      return { errors: {}, result: null, incomplete: true };
    }
    const known = parseNumber(input.knownFactor);
    const value = parseNumber(input.productOrSum);
    if (known == null) errors.knownFactor = 'Please enter a valid known factor.';
    if (value == null) errors.productOrSum = 'Please enter a valid number.';
    if (errors.knownFactor || errors.productOrSum) {
      return { errors, result: null, incomplete: true };
    }
    const out = solveOneFactor(known!, input.knownSecondary, value!);
    if (!out.ok) {
      return { errors: { form: out.error }, result: null, incomplete: false };
    }
    return { errors: {}, result: out.result, incomplete: false };
  }

  // product-sum
  const pEmpty = !input.product.trim();
  const sEmpty = !input.sum.trim();
  if (pEmpty || sEmpty) {
    return { errors: {}, result: null, incomplete: true };
  }
  const product = parseNumber(input.product);
  const sum = parseNumber(input.sum);
  if (product == null) errors.product = 'Please enter a valid product.';
  if (sum == null) errors.sum = 'Please enter a valid sum.';
  if (errors.product || errors.sum) {
    return { errors, result: null, incomplete: true };
  }
  const out = solveProductSum(product!, sum!);
  if (!out.ok) return { errors: { form: out.error }, result: null, incomplete: false };
  return { errors: {}, result: out.result, incomplete: false };
}

export function resetDiamondProblemCalculator(): DiamondProblemInput {
  return createDefaultInput();
}

export function clearDiamondProblemCalculator(): DiamondProblemInput {
  return createBlankInput();
}
