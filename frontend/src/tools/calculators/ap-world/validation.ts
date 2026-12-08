import { buildApWorldResult } from './calculation';
import {
  DBQ_MAX,
  LEQ_MAX,
  MCQ_MAX,
  SAQ_MAX,
  type ApWorldFieldErrors,
  type ApWorldInput,
  type ApWorldResult,
} from './types';

function parseIntField(raw: string, max: number): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || n > max) return null;
  return n;
}

export function validateApWorldInputs(
  input: ApWorldInput,
): ApWorldFieldErrors {
  const errors: ApWorldFieldErrors = {};

  if (input.mcq.trim() && parseIntField(input.mcq, MCQ_MAX) == null) {
    errors.mcq = `Enter an integer 0–${MCQ_MAX}.`;
  }
  if (input.saq1.trim() && parseIntField(input.saq1, SAQ_MAX) == null) {
    errors.saq1 = `Enter an integer 0–${SAQ_MAX}.`;
  }
  if (input.saq2.trim() && parseIntField(input.saq2, SAQ_MAX) == null) {
    errors.saq2 = `Enter an integer 0–${SAQ_MAX}.`;
  }
  if (input.saq3.trim() && parseIntField(input.saq3, SAQ_MAX) == null) {
    errors.saq3 = `Enter an integer 0–${SAQ_MAX}.`;
  }
  if (input.dbq.trim() && parseIntField(input.dbq, DBQ_MAX) == null) {
    errors.dbq = `Enter an integer 0–${DBQ_MAX}.`;
  }
  if (input.leq.trim() && parseIntField(input.leq, LEQ_MAX) == null) {
    errors.leq = `Enter an integer 0–${LEQ_MAX}.`;
  }

  return errors;
}

export function evaluateApWorld(input: ApWorldInput): {
  errors: ApWorldFieldErrors;
  result: ApWorldResult | null;
  incomplete: boolean;
} {
  const errors = validateApWorldInputs(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const mcq = parseIntField(input.mcq, MCQ_MAX);
  const saq1 = parseIntField(input.saq1, SAQ_MAX);
  const saq2 = parseIntField(input.saq2, SAQ_MAX);
  const saq3 = parseIntField(input.saq3, SAQ_MAX);
  const dbq = parseIntField(input.dbq, DBQ_MAX);
  const leq = parseIntField(input.leq, LEQ_MAX);

  if (
    mcq == null ||
    saq1 == null ||
    saq2 == null ||
    saq3 == null ||
    dbq == null ||
    leq == null
  ) {
    return { errors: {}, result: null, incomplete: true };
  }

  const result = buildApWorldResult({ mcq, saq1, saq2, saq3, dbq, leq });

  if (!result) {
    return {
      errors: { form: 'Unable to calculate from the provided scores.' },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function applyApWorldEdit(
  prev: ApWorldInput,
  patch: Partial<ApWorldInput>,
): ApWorldInput {
  return { ...prev, ...patch };
}

export function resetApWorldCalculator(): ApWorldInput {
  return {
    mcq: '',
    saq1: '',
    saq2: '',
    saq3: '',
    dbq: '',
    leq: '',
  };
}
