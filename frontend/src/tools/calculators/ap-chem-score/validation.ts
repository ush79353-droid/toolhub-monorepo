import { buildApChemScoreResult } from './calculation';
import {
  LQ_MAX,
  MC_MAX,
  SQ_MAX,
  type ApChemScoreFieldErrors,
  type ApChemScoreInput,
  type ApChemScoreResult,
} from './types';

function parseIntField(raw: string, max: number): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || n > max) return null;
  return n;
}

export function validateApChemScoreInput(
  input: ApChemScoreInput,
): ApChemScoreFieldErrors {
  const errors: ApChemScoreFieldErrors = {};

  if (
    input.multipleChoice.trim() &&
    parseIntField(input.multipleChoice, MC_MAX) == null
  ) {
    errors.multipleChoice = `Enter an integer 0–${MC_MAX}.`;
  }
  for (const key of ['lq1', 'lq2', 'lq3'] as const) {
    if (input[key].trim() && parseIntField(input[key], LQ_MAX) == null) {
      errors[key] = `Enter an integer 0–${LQ_MAX}.`;
    }
  }
  for (const key of ['sq1', 'sq2', 'sq3', 'sq4'] as const) {
    if (input[key].trim() && parseIntField(input[key], SQ_MAX) == null) {
      errors[key] = `Enter an integer 0–${SQ_MAX}.`;
    }
  }

  return errors;
}

export function evaluateApChemScore(input: ApChemScoreInput): {
  errors: ApChemScoreFieldErrors;
  result: ApChemScoreResult | null;
  incomplete: boolean;
} {
  const errors = validateApChemScoreInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const mc = parseIntField(input.multipleChoice, MC_MAX);
  const lq1 = parseIntField(input.lq1, LQ_MAX);
  const lq2 = parseIntField(input.lq2, LQ_MAX);
  const lq3 = parseIntField(input.lq3, LQ_MAX);
  const sq1 = parseIntField(input.sq1, SQ_MAX);
  const sq2 = parseIntField(input.sq2, SQ_MAX);
  const sq3 = parseIntField(input.sq3, SQ_MAX);
  const sq4 = parseIntField(input.sq4, SQ_MAX);

  if (
    mc == null ||
    lq1 == null ||
    lq2 == null ||
    lq3 == null ||
    sq1 == null ||
    sq2 == null ||
    sq3 == null ||
    sq4 == null
  ) {
    return { errors: {}, result: null, incomplete: true };
  }

  const result = buildApChemScoreResult({
    multipleChoice: mc,
    lq1,
    lq2,
    lq3,
    sq1,
    sq2,
    sq3,
    sq4,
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

export function applyApChemScoreEdit(
  prev: ApChemScoreInput,
  patch: Partial<ApChemScoreInput>,
): ApChemScoreInput {
  return { ...prev, ...patch };
}
