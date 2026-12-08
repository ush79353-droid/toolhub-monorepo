import { buildApBioScoreResult } from './calculation';
import {
  Q1_MAX,
  Q2_MAX,
  Q3_MAX,
  Q4_MAX,
  Q5_MAX,
  MC_MAX,
  type ApBioScoreFieldErrors,
  type ApBioScoreInput,
  type ApBioScoreResult,
} from './types';

function parseIntField(raw: string, max: number): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || n > max) return null;
  return n;
}

export function validateApBioScoreInput(
  input: ApBioScoreInput,
): ApBioScoreFieldErrors {
  const errors: ApBioScoreFieldErrors = {};

  if (
    input.multipleChoice.trim() &&
    parseIntField(input.multipleChoice, MC_MAX) == null
  ) {
    errors.multipleChoice = `Enter an integer 0–${MC_MAX}.`;
  }
  if (input.q1.trim() && parseIntField(input.q1, Q1_MAX) == null) {
    errors.q1 = `Enter an integer 0–${Q1_MAX}.`;
  }
  if (input.q2.trim() && parseIntField(input.q2, Q2_MAX) == null) {
    errors.q2 = `Enter an integer 0–${Q2_MAX}.`;
  }
  if (input.q3.trim() && parseIntField(input.q3, Q3_MAX) == null) {
    errors.q3 = `Enter an integer 0–${Q3_MAX}.`;
  }
  if (input.q4.trim() && parseIntField(input.q4, Q4_MAX) == null) {
    errors.q4 = `Enter an integer 0–${Q4_MAX}.`;
  }
  if (input.q5.trim() && parseIntField(input.q5, Q5_MAX) == null) {
    errors.q5 = `Enter an integer 0–${Q5_MAX}.`;
  }

  return errors;
}

export function evaluateApBioScore(input: ApBioScoreInput): {
  errors: ApBioScoreFieldErrors;
  result: ApBioScoreResult | null;
  incomplete: boolean;
} {
  const errors = validateApBioScoreInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const mc = parseIntField(input.multipleChoice, MC_MAX);
  const q1 = parseIntField(input.q1, Q1_MAX);
  const q2 = parseIntField(input.q2, Q2_MAX);
  const q3 = parseIntField(input.q3, Q3_MAX);
  const q4 = parseIntField(input.q4, Q4_MAX);
  const q5 = parseIntField(input.q5, Q5_MAX);

  if (
    mc == null ||
    q1 == null ||
    q2 == null ||
    q3 == null ||
    q4 == null ||
    q5 == null
  ) {
    return { errors: {}, result: null, incomplete: true };
  }

  const result = buildApBioScoreResult({
    multipleChoice: mc,
    q1,
    q2,
    q3,
    q4,
    q5,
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

export function applyApBioScoreEdit(
  prev: ApBioScoreInput,
  patch: Partial<ApBioScoreInput>,
): ApBioScoreInput {
  return { ...prev, ...patch };
}
