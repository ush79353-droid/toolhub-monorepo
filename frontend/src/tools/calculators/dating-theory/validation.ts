import { generateDatingTheoryResult } from './calculation';
import type {
  DatingTheoryFieldErrors,
  DatingTheoryInput,
  DatingTheoryResult,
  StrategyMode,
} from './types';
import { STRATEGY_OPTIONS } from './types';

const MAX_N = 100_000;

function isStrategy(v: string): v is StrategyMode {
  return STRATEGY_OPTIONS.some((o) => o.value === v);
}

function parsePositiveInt(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (!/^-?\d+$/.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isInteger(n) || !Number.isFinite(n)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value: n, blank: false, invalid: false };
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { value: null, blank: false, invalid: true };
  return { value: n, blank: false, invalid: false };
}

export function evaluateDatingTheory(input: DatingTheoryInput): {
  errors: DatingTheoryFieldErrors;
  result: DatingTheoryResult | null;
} {
  const errors: DatingTheoryFieldErrors = {};

  if (!isStrategy(input.strategy)) {
    errors.form = 'Please select a valid strategy.';
  }

  const nParsed = parsePositiveInt(input.candidates);
  if (nParsed.blank) {
    errors.candidates = 'Please enter the number of potential partners.';
  } else if (nParsed.invalid || nParsed.value == null) {
    errors.candidates = 'Candidate count must be a whole number.';
  } else if (nParsed.value < 1) {
    errors.candidates = 'Candidate count must be at least 1.';
  } else if (nParsed.value > MAX_N) {
    errors.candidates = `Candidate count must be ${MAX_N.toLocaleString('en-US')} or less.`;
  }

  let rejectPercent = 0;
  let rejectCountCustom = 0;

  if (input.strategy === 'customPercent') {
    const p = parseNumber(input.rejectPercent);
    if (p.blank) {
      errors.rejectPercent = 'Please enter a rejection percentage.';
    } else if (p.invalid || p.value == null) {
      errors.rejectPercent = 'Please enter a valid percentage.';
    } else if (p.value < 0 || p.value > 100) {
      errors.rejectPercent = 'Rejection percentage must be between 0 and 100.';
    } else {
      rejectPercent = p.value;
    }
  }

  if (input.strategy === 'customCount') {
    const r = parsePositiveInt(input.rejectCount);
    if (r.blank) {
      errors.rejectCount = 'Please enter how many candidates to reject first.';
    } else if (r.invalid || r.value == null) {
      errors.rejectCount = 'Rejection count must be a whole number.';
    } else if (r.value < 0) {
      errors.rejectCount = 'Rejection count cannot be negative.';
    } else if (nParsed.value != null && r.value >= nParsed.value) {
      errors.rejectCount =
        'Rejection count must be less than the total number of candidates.';
    } else {
      rejectCountCustom = r.value;
    }
  }

  if (Object.keys(errors).length > 0 || nParsed.value == null) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateDatingTheoryResult({
        n: nParsed.value,
        strategy: input.strategy,
        rejectPercent,
        rejectCountCustom,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate dating-theory probabilities.' },
      result: null,
    };
  }
}
