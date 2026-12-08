import {
  buildImpactFactorResult,
  parseNonNegativeInteger,
} from './calculation';
import {
  ZERO_DENOMINATOR_MESSAGE,
  createBlankInput,
  createDefaultInput,
  type ImpactFactorFieldErrors,
  type ImpactFactorInput,
  type ImpactFactorResult,
} from './types';

export function validateImpactFactorInputs(
  input: ImpactFactorInput,
): ImpactFactorFieldErrors {
  const errors: ImpactFactorFieldErrors = {};

  if (input.citations.trim() && parseNonNegativeInteger(input.citations) == null) {
    errors.citations = 'Enter a non-negative whole number of citations.';
  }
  if (
    input.previousYearPubs.trim() &&
    parseNonNegativeInteger(input.previousYearPubs) == null
  ) {
    errors.previousYearPubs =
      'Enter a non-negative whole number of publications.';
  }
  if (
    input.twoYearsBeforePubs.trim() &&
    parseNonNegativeInteger(input.twoYearsBeforePubs) == null
  ) {
    errors.twoYearsBeforePubs =
      'Enter a non-negative whole number of publications.';
  }

  const c = parseNonNegativeInteger(input.citations);
  const p1 = parseNonNegativeInteger(input.previousYearPubs);
  const p2 = parseNonNegativeInteger(input.twoYearsBeforePubs);
  if (
    c != null &&
    p1 != null &&
    p2 != null &&
    p1 + p2 === 0
  ) {
    errors.form = ZERO_DENOMINATOR_MESSAGE;
  }

  return errors;
}

export function evaluateImpactFactor(input: ImpactFactorInput): {
  errors: ImpactFactorFieldErrors;
  result: ImpactFactorResult | null;
  incomplete: boolean;
} {
  const errors = validateImpactFactorInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  if (
    !input.citations.trim() ||
    !input.previousYearPubs.trim() ||
    !input.twoYearsBeforePubs.trim()
  ) {
    return { errors, result: null, incomplete: true };
  }

  const citations = parseNonNegativeInteger(input.citations);
  const previousYearPubs = parseNonNegativeInteger(input.previousYearPubs);
  const twoYearsBeforePubs = parseNonNegativeInteger(input.twoYearsBeforePubs);
  if (
    citations == null ||
    previousYearPubs == null ||
    twoYearsBeforePubs == null
  ) {
    return { errors, result: null, incomplete: true };
  }

  const result = buildImpactFactorResult({
    citations,
    previousYearPubs,
    twoYearsBeforePubs,
  });

  if (!result) {
    return {
      errors: { form: ZERO_DENOMINATOR_MESSAGE },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function applyImpactFactorEdit(
  prev: ImpactFactorInput,
  patch: Partial<ImpactFactorInput>,
): ImpactFactorInput {
  return { ...prev, ...patch };
}

export function resetImpactFactorCalculator(): ImpactFactorInput {
  return createDefaultInput();
}

export function clearImpactFactorCalculator(): ImpactFactorInput {
  return createBlankInput();
}
