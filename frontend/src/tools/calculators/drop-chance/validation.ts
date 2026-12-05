import {
  convertOneInNToProbability,
  convertPercentageToProbability,
  generateDropChanceResult,
} from './calculation';
import type {
  DcFieldErrors,
  DropChanceInput,
  DropChanceResult,
} from './types';

function parseNum(
  raw: string,
  label: string,
  errors: DcFieldErrors,
  key: keyof DcFieldErrors,
  opts: {
    allowZero?: boolean;
    integer?: boolean;
    min?: number;
    max?: number;
    optional?: boolean;
  }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (opts.optional) return null;
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (opts.integer && !Number.isInteger(n)) {
    errors[key] = `${label} must be a whole number.`;
    return null;
  }
  const min = opts.min ?? (opts.allowZero ? 0 : Number.EPSILON);
  if (n < min || (!opts.allowZero && n <= 0 && opts.min == null)) {
    if (opts.allowZero && n < 0) {
      errors[key] = `${label} cannot be negative.`;
      return null;
    }
    if (!opts.allowZero && n <= 0) {
      errors[key] = `${label} must be greater than zero.`;
      return null;
    }
  }
  if (opts.min != null && n < opts.min) {
    errors[key] = `${label} must be ≥ ${opts.min}.`;
    return null;
  }
  if (opts.max != null && n > opts.max) {
    errors[key] = `${label} must be ≤ ${opts.max}.`;
    return null;
  }
  return n;
}

export function evaluateDropChance(input: DropChanceInput): {
  errors: DcFieldErrors;
  result: DropChanceResult | null;
} {
  const errors: DcFieldErrors = {};

  let p: number | null = null;

  if (input.chanceMode === 'percent') {
    const percent = parseNum(
      input.percent,
      'drop chance percent',
      errors,
      'percent',
      { allowZero: true, min: 0, max: 100 }
    );
    if (percent != null) {
      p = convertPercentageToProbability(percent);
    }
  } else {
    const oneInN = parseNum(
      input.oneInN,
      '1-in-N denominator',
      errors,
      'oneInN',
      { min: Number.EPSILON, max: 1e15 }
    );
    if (oneInN != null) {
      p = convertOneInNToProbability(oneInN);
      if (!(p > 0) || !(p <= 1)) {
        errors.oneInN = 'Denominator must yield a valid probability.';
        p = null;
      }
    }
  }

  const runs = parseNum(input.runs, 'runs', errors, 'runs', {
    integer: true,
    min: 1,
    max: 1e9,
  });

  let targetProbability: number | null = null;
  const targetRaw = input.targetPercent.trim();
  if (targetRaw !== '') {
    const targetPct = parseNum(
      input.targetPercent,
      'target probability',
      errors,
      'targetPercent',
      { allowZero: true, min: 0, max: 100 }
    );
    if (targetPct != null) {
      targetProbability = convertPercentageToProbability(targetPct);
      if (targetProbability >= 1 && p != null && p < 1) {
        errors.targetPercent =
          'A 100% target is only reachable with a 100% drop chance.';
      }
    }
  }

  if (p == null || runs == null || Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateDropChanceResult({
      p,
      runs,
      chanceMode: input.chanceMode,
      targetProbability,
    }),
  };
}
