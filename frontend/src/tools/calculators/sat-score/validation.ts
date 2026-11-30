import {
  computeOfficialTotal,
  computePracticeRaw,
  isValidOfficialSection,
} from './calculation';
import {
  MATH_MODULE_MAX,
  RW_MODULE_MAX,
  type SatScoreFieldErrors,
  type SatScoreInput,
  type SatScoreResult,
} from './types';

function parseIntField(
  raw: string,
  min: number,
  max: number,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { ok: false, error: `${label} is required.` };
  }
  if (!/^-?\d+$/.test(trimmed)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isInteger(value)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  if (value < min || value > max) {
    return {
      ok: false,
      error: `${label} must be an integer from ${min} to ${max}.`,
    };
  }
  return { ok: true, value };
}

function parseOfficialSection(
  raw: string,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { ok: false, error: `${label} is required.` };
  }
  if (!/^-?\d+$/.test(trimmed)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!isValidOfficialSection(value)) {
    return {
      ok: false,
      error: `${label} must be 200–800 in steps of 10 (official SAT increments).`,
    };
  }
  return { ok: true, value };
}

export function validateSatScoreInputs(input: SatScoreInput): {
  ok: boolean;
  errors: SatScoreFieldErrors;
} {
  const errors: SatScoreFieldErrors = {};

  if (input.mode === 'practice') {
    const rw1 = parseIntField(
      input.rwModule1,
      0,
      RW_MODULE_MAX,
      'Reading & Writing Module 1'
    );
    if (!rw1.ok) errors.rwModule1 = rw1.error;

    const rw2 = parseIntField(
      input.rwModule2,
      0,
      RW_MODULE_MAX,
      'Reading & Writing Module 2'
    );
    if (!rw2.ok) errors.rwModule2 = rw2.error;

    const m1 = parseIntField(
      input.mathModule1,
      0,
      MATH_MODULE_MAX,
      'Math Module 1'
    );
    if (!m1.ok) errors.mathModule1 = m1.error;

    const m2 = parseIntField(
      input.mathModule2,
      0,
      MATH_MODULE_MAX,
      'Math Module 2'
    );
    if (!m2.ok) errors.mathModule2 = m2.error;
  } else {
    const rw = parseOfficialSection(
      input.officialRw,
      'Official Reading and Writing score'
    );
    if (!rw.ok) errors.officialRw = rw.error;

    const math = parseOfficialSection(
      input.officialMath,
      'Official Math score'
    );
    if (!math.ok) errors.officialMath = math.error;
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateSatScore(input: SatScoreInput): {
  errors: SatScoreFieldErrors;
  result: SatScoreResult | null;
} {
  const { ok, errors } = validateSatScoreInputs(input);
  if (!ok) {
    return { errors, result: null };
  }

  try {
    if (input.mode === 'practice') {
      const practice = computePracticeRaw({
        rwM1: Number(input.rwModule1),
        rwM2: Number(input.rwModule2),
        mathM1: Number(input.mathModule1),
        mathM2: Number(input.mathModule2),
        rwRoute: input.rwRoute,
        mathRoute: input.mathRoute,
      });
      return {
        errors: {},
        result: { mode: 'practice', practice, official: null },
      };
    }

    const official = computeOfficialTotal(
      Number(input.officialRw),
      Number(input.officialMath)
    );
    return {
      errors: {},
      result: { mode: 'official', practice: null, official },
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
