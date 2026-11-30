/**
 * GMAT Score Calculator — validation (pure).
 */

import {
  compareAttempts,
  computeGmatScore,
  estimateTotalLinear,
  isValidSectionScore,
  isValidTotalScore,
  weeksUntilIso,
} from './calculation';
import type {
  GmatScoreFieldErrors,
  GmatScoreInput,
  GmatScoreResult,
} from './types';

function trim(s: string): string {
  return s.trim();
}

function parseIntStrict(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function parseDecimal(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

const ISO = /^\d{4}-\d{2}-\d{2}$/;

function requireSection(
  raw: string,
  field: keyof GmatScoreFieldErrors,
  label: string,
  errors: GmatScoreFieldErrors
): number | null {
  if (trim(raw) === '') {
    errors[field] = `${label} is required.`;
    return null;
  }
  if (/\./.test(trim(raw))) {
    errors[field] = `${label} must be a whole number (no decimals).`;
    return null;
  }
  const n = parseIntStrict(raw);
  if (n === null || !isValidSectionScore(n)) {
    errors[field] = `${label} must be an integer from 60 to 90.`;
    return null;
  }
  return n;
}

export function validateGmatScoreInputs(
  input: GmatScoreInput
): { ok: boolean; errors: GmatScoreFieldErrors } {
  const errors: GmatScoreFieldErrors = {};

  requireSection(input.quant, 'quant', 'Quantitative Reasoning', errors);
  requireSection(input.verbal, 'verbal', 'Verbal Reasoning', errors);
  requireSection(
    input.dataInsights,
    'dataInsights',
    'Data Insights',
    errors
  );

  if (input.mode === 'official') {
    if (trim(input.officialTotal) === '') {
      errors.officialTotal = 'Enter your official GMAT total score.';
    } else {
      const t = parseIntStrict(input.officialTotal);
      if (t === null || !isValidTotalScore(t)) {
        errors.officialTotal =
          'Official total must be 205–805 in steps of 10 and end in 5.';
      }
    }
  }

  if (input.showTarget) {
    const t = parseIntStrict(input.targetTotal);
    if (t === null || !isValidTotalScore(t)) {
      errors.targetTotal =
        'Target must be a valid GMAT total (205–805, step 10, ends in 5).';
    }
  }

  if (input.showSimulator) {
    requireSection(input.simQuant, 'simQuant', 'Simulated Quant', errors);
    requireSection(input.simVerbal, 'simVerbal', 'Simulated Verbal', errors);
    requireSection(
      input.simDataInsights,
      'simDataInsights',
      'Simulated Data Insights',
      errors
    );
  }

  if (input.showCombinations) {
    const t = parseIntStrict(input.comboTarget);
    if (t === null || !isValidTotalScore(t)) {
      errors.comboTarget = 'Combination target must be a valid GMAT total.';
    }
    for (const [raw, field, label] of [
      [input.comboMinQuant, 'comboMinQuant', 'Min Quant'],
      [input.comboMinVerbal, 'comboMinVerbal', 'Min Verbal'],
      [input.comboMinData, 'comboMinData', 'Min Data Insights'],
    ] as const) {
      const n = parseIntStrict(raw);
      if (n === null || !isValidSectionScore(n)) {
        errors[field] = `${label} must be an integer from 60 to 90.`;
      }
    }
  }

  if (input.showCompare) {
    requireSection(input.attemptAQuant, 'attemptAQuant', 'Attempt A Quant', errors);
    requireSection(input.attemptAVerbal, 'attemptAVerbal', 'Attempt A Verbal', errors);
    requireSection(input.attemptAData, 'attemptAData', 'Attempt A Data Insights', errors);
    requireSection(input.attemptBQuant, 'attemptBQuant', 'Attempt B Quant', errors);
    requireSection(input.attemptBVerbal, 'attemptBVerbal', 'Attempt B Verbal', errors);
    requireSection(input.attemptBData, 'attemptBData', 'Attempt B Data Insights', errors);
  }

  if (input.showStudy) {
    if (!ISO.test(trim(input.examDate))) {
      errors.examDate = 'Exam date must be YYYY-MM-DD.';
    } else {
      const today = new Date();
      const y = today.getFullYear();
      const m = String(today.getMonth() + 1).padStart(2, '0');
      const d = String(today.getDate()).padStart(2, '0');
      const weeks = weeksUntilIso(`${y}-${m}-${d}`, trim(input.examDate));
      if (weeks === null) {
        errors.examDate = 'Exam date must be today or in the future.';
      }
    }
    const h = parseDecimal(input.studyHoursPerWeek);
    if (h === null || h <= 0 || h > 80) {
      errors.studyHoursPerWeek =
        'Study hours per week must be greater than 0 and at most 80.';
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateGmatScore(input: GmatScoreInput): {
  errors: GmatScoreFieldErrors;
  result: GmatScoreResult | null;
} {
  const { ok, errors } = validateGmatScoreInputs(input);
  if (!ok) return { errors, result: null };

  const quant = parseIntStrict(input.quant)!;
  const verbal = parseIntStrict(input.verbal)!;
  const dataInsights = parseIntStrict(input.dataInsights)!;

  const officialTotal =
    input.mode === 'official' ? parseIntStrict(input.officialTotal) : null;

  const targetTotal = input.showTarget
    ? parseIntStrict(input.targetTotal)
    : null;

  const sim = input.showSimulator
    ? {
        quant: parseIntStrict(input.simQuant)!,
        verbal: parseIntStrict(input.simVerbal)!,
        dataInsights: parseIntStrict(input.simDataInsights)!,
      }
    : null;

  const combo = input.showCombinations
    ? {
        target: parseIntStrict(input.comboTarget)!,
        minQ: parseIntStrict(input.comboMinQuant)!,
        minV: parseIntStrict(input.comboMinVerbal)!,
        minD: parseIntStrict(input.comboMinData)!,
      }
    : null;

  const compare = input.showCompare
    ? {
        aQ: parseIntStrict(input.attemptAQuant)!,
        aV: parseIntStrict(input.attemptAVerbal)!,
        aD: parseIntStrict(input.attemptAData)!,
        bQ: parseIntStrict(input.attemptBQuant)!,
        bV: parseIntStrict(input.attemptBVerbal)!,
        bD: parseIntStrict(input.attemptBData)!,
      }
    : null;

  let study: { weeks: number; weeklyHours: number } | null = null;
  if (input.showStudy) {
    const today = new Date();
    const y = today.getFullYear();
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const d = String(today.getDate()).padStart(2, '0');
    const weeks = weeksUntilIso(`${y}-${m}-${d}`, trim(input.examDate))!;
    study = {
      weeks,
      weeklyHours: parseDecimal(input.studyHoursPerWeek)!,
    };
  }

  const result = computeGmatScore({
    mode: input.mode,
    quant,
    verbal,
    dataInsights,
    officialTotal,
    targetTotal,
    sim,
    combo,
    compare,
    study,
  });

  return { errors: {}, result };
}

/** Exported for tests that need direct helpers without full evaluate. */
export { estimateTotalLinear, compareAttempts, isValidTotalScore };
