import { buildPteScoreResult, validatePTEScore } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type PteScoreFieldErrors,
  type PteScoreInput,
  type PteScoreResult,
} from './types';

export function validatePteScoreInputs(
  input: PteScoreInput,
): PteScoreFieldErrors {
  const errors: PteScoreFieldErrors = {};
  if (!input.score.trim()) return errors;

  const check = validatePTEScore(input.score);
  if (!check.ok && check.error) {
    errors.score = check.error;
  }
  return errors;
}

export function evaluatePteScore(input: PteScoreInput): {
  errors: PteScoreFieldErrors;
  result: PteScoreResult | null;
  incomplete: boolean;
} {
  const errors = validatePteScoreInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  if (!input.score.trim()) {
    return { errors, result: null, incomplete: true };
  }

  const check = validatePTEScore(input.score);
  if (!check.ok || check.value == null) {
    return {
      errors: { score: check.error ?? 'Enter a valid PTE score.' },
      result: null,
      incomplete: true,
    };
  }

  const result = buildPteScoreResult(check.value);
  if (!result) {
    return {
      errors: { form: 'Unable to interpret this PTE score.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function applyPteScoreEdit(
  prev: PteScoreInput,
  patch: Partial<PteScoreInput>,
): PteScoreInput {
  return { ...prev, ...patch };
}

export function resetPTECalculator(): PteScoreInput {
  return createDefaultInput();
}

export function clearPteScoreCalculator(): PteScoreInput {
  return createBlankInput();
}
