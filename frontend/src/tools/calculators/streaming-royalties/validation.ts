import { isSupportedCurrency } from '@/tools/shared/currency';
import { generateStreamingRoyaltiesResult } from './calculation';
import {
  PLATFORMS,
  type StreamingPlatformId,
} from './platforms';
import type {
  StreamingRoyaltiesFieldErrors,
  StreamingRoyaltiesInput,
  StreamingRoyaltiesResult,
  TimeUnit,
} from './types';
import { TIME_UNIT_OPTIONS } from './types';

const MAX_HOURS = 24 * 31 * 12; // up to a year of continuous listening

function isPlatform(v: string): v is StreamingPlatformId {
  return Object.prototype.hasOwnProperty.call(PLATFORMS, v);
}

function isTimeUnit(v: string): v is TimeUnit {
  return TIME_UNIT_OPTIONS.some((o) => o.value === v);
}

function parseNonNeg(raw: string): {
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

export function evaluateStreamingRoyalties(
  input: StreamingRoyaltiesInput,
  rates: Record<string, number> | null
): {
  errors: StreamingRoyaltiesFieldErrors;
  result: StreamingRoyaltiesResult | null;
} {
  const errors: StreamingRoyaltiesFieldErrors = {};

  if (!isPlatform(input.platform)) {
    errors.platform = 'Please select a supported streaming service.';
  }
  if (!isTimeUnit(input.timeUnit)) {
    errors.timeUnit = 'Please select hours or days.';
  }
  if (!isSupportedCurrency(input.currency)) {
    errors.currency = 'Please select a valid currency.';
  }

  const time = parseNonNeg(input.listeningTime);
  if (time.blank) {
    errors.listeningTime = 'Please enter the listening time.';
  } else if (time.invalid || time.value == null) {
    errors.listeningTime = 'Please enter a valid listening time.';
  } else if (time.value < 0) {
    errors.listeningTime = 'Listening time cannot be negative.';
  } else if (!(time.value > 0)) {
    // zero → valid zero royalty result
  } else {
    const hours =
      input.timeUnit === 'days' ? time.value * 24 : time.value;
    if (hours > MAX_HOURS) {
      errors.listeningTime = 'Listening time is too large.';
    }
  }

  if (Object.keys(errors).length > 0 || time.value == null) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateStreamingRoyaltiesResult({
        platform: input.platform,
        listeningValue: time.value,
        timeUnit: input.timeUnit,
        currency: input.currency,
        rates,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to estimate streaming royalties.' },
      result: null,
    };
  }
}
