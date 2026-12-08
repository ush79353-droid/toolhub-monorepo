import { buildApLangScoreResult } from './calculation';
import {
  ESSAY_MAX,
  MC_MAX,
  type ApLangScoreFieldErrors,
  type ApLangScoreInput,
  type ApLangScoreResult,
} from './types';

function parseIntField(raw: string, max: number): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || n > max) return null;
  return n;
}

export function validateApLangScoreInput(
  input: ApLangScoreInput,
): ApLangScoreFieldErrors {
  const errors: ApLangScoreFieldErrors = {};

  if (input.reading.trim() && parseIntField(input.reading, MC_MAX) == null) {
    errors.reading = `Enter an integer 0–${MC_MAX}.`;
  }
  if (
    input.synthesis.trim() &&
    parseIntField(input.synthesis, ESSAY_MAX) == null
  ) {
    errors.synthesis = `Enter an integer 0–${ESSAY_MAX}.`;
  }
  if (
    input.rhetorical.trim() &&
    parseIntField(input.rhetorical, ESSAY_MAX) == null
  ) {
    errors.rhetorical = `Enter an integer 0–${ESSAY_MAX}.`;
  }
  if (
    input.argument.trim() &&
    parseIntField(input.argument, ESSAY_MAX) == null
  ) {
    errors.argument = `Enter an integer 0–${ESSAY_MAX}.`;
  }

  return errors;
}

export function evaluateApLangScore(input: ApLangScoreInput): {
  errors: ApLangScoreFieldErrors;
  result: ApLangScoreResult | null;
  incomplete: boolean;
} {
  const errors = validateApLangScoreInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const reading = parseIntField(input.reading, MC_MAX);
  const synthesis = parseIntField(input.synthesis, ESSAY_MAX);
  const rhetorical = parseIntField(input.rhetorical, ESSAY_MAX);
  const argument = parseIntField(input.argument, ESSAY_MAX);

  if (
    reading == null ||
    synthesis == null ||
    rhetorical == null ||
    argument == null
  ) {
    return { errors: {}, result: null, incomplete: true };
  }

  const result = buildApLangScoreResult({
    reading,
    synthesis,
    rhetorical,
    argument,
  });

  if (!result) {
    return {
      errors: { form: 'Unable to calculate from the provided scores.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function applyApLangScoreEdit(
  prev: ApLangScoreInput,
  patch: Partial<ApLangScoreInput>,
): ApLangScoreInput {
  return { ...prev, ...patch };
}
