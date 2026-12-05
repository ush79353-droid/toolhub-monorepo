import { generateRpmResult } from './calculation';
import type {
  RpmFieldErrors,
  RpmInput,
  RpmResult,
  TimeUnit,
} from './types';
import { TIME_UNIT_OPTIONS } from './types';

const MAX_ROUNDS = 1e12;
const MAX_TIME = 1e12;

function isTimeUnit(v: string): v is TimeUnit {
  return TIME_UNIT_OPTIONS.some((o) => o.value === v);
}

function parsePositiveNumber(raw: string): {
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

export function evaluateRpm(input: RpmInput): {
  errors: RpmFieldErrors;
  result: RpmResult | null;
} {
  const errors: RpmFieldErrors = {};

  if (!isTimeUnit(input.timeUnit)) {
    errors.timeUnit = 'Please select a valid time unit.';
  }

  const rounds = parsePositiveNumber(input.rounds);
  if (rounds.blank) {
    errors.rounds = 'Please enter the number of rounds fired.';
  } else if (rounds.invalid || rounds.value == null) {
    errors.rounds = 'Please enter a valid number of rounds.';
  } else if (!(rounds.value > 0)) {
    errors.rounds = 'Number of rounds must be greater than zero.';
  } else if (rounds.value > MAX_ROUNDS) {
    errors.rounds = 'Number of rounds is too large.';
  }

  const time = parsePositiveNumber(input.time);
  if (time.blank) {
    errors.time = 'Please enter the time taken.';
  } else if (time.invalid || time.value == null) {
    errors.time = 'Please enter a valid time.';
  } else if (!(time.value > 0)) {
    errors.time = 'Time must be greater than zero.';
  } else if (time.value > MAX_TIME) {
    errors.time = 'Time value is too large.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateRpmResult({
        rounds: rounds.value!,
        time: time.value!,
        timeUnit: input.timeUnit,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate rounds per minute.' },
      result: null,
    };
  }
}
