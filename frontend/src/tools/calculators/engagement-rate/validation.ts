import {
  calculateMultiPostER,
  calculateSingleER,
} from './calculation';
import type {
  EngagementFieldErrors,
  EngagementInput,
  EngagementResult,
} from './types';

function parseNonNeg(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(t)) {
    return { value: null, blank: false, invalid: true };
  }
  if (!/^\d+(\.\d+)?$/.test(t)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    return { value: null, blank: false, invalid: true };
  }
  return { value: n, blank: false, invalid: false };
}

function requireEngagements(raw: string): {
  value: number | null;
  error?: string;
} {
  const p = parseNonNeg(raw);
  if (p.blank) return { value: null, error: 'Enter total engagements.' };
  if (p.invalid || p.value == null) {
    return { value: null, error: 'Enter a non-negative number.' };
  }
  return { value: p.value };
}

function requirePositiveDenom(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const p = parseNonNeg(raw);
  if (p.blank) return { value: null, error: `Enter ${label.toLowerCase()}.` };
  if (p.invalid || p.value == null) {
    return { value: null, error: `Enter a valid ${label.toLowerCase()}.` };
  }
  if (!(p.value > 0)) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return { value: p.value };
}

export function evaluateEngagement(input: EngagementInput): {
  errors: EngagementFieldErrors;
  result: EngagementResult | null;
} {
  const errors: EngagementFieldErrors = {};
  const modes = [
    'reach',
    'impressions',
    'followers',
    'views',
    'average',
  ] as const;
  if (!(modes as readonly string[]).includes(input.mode)) {
    return { errors: { form: 'Select a calculation method.' }, result: null };
  }

  try {
    if (input.mode === 'average') {
      if (input.posts.length < 1) {
        return {
          errors: { form: 'Add at least one post.' },
          result: null,
        };
      }
      const posts: { engagements: number; reach: number }[] = [];
      input.posts.forEach((post, i) => {
        const eng = requireEngagements(post.engagements);
        const reach = requirePositiveDenom(post.reach, 'Reach');
        if (eng.error) errors[`post${i}Eng`] = eng.error;
        if (reach.error) errors[`post${i}Reach`] = reach.error;
        if (eng.value != null && reach.value != null) {
          posts.push({ engagements: eng.value, reach: reach.value });
        }
      });
      if (Object.keys(errors).length > 0 || posts.length !== input.posts.length) {
        return { errors, result: null };
      }
      return { errors, result: calculateMultiPostER(posts) };
    }

    const denLabel =
      input.mode === 'reach'
        ? 'Reach'
        : input.mode === 'impressions'
          ? 'Impressions'
          : input.mode === 'followers'
            ? 'Followers'
            : 'Views';

    const eng = requireEngagements(input.engagements);
    const den = requirePositiveDenom(input.denominator, denLabel);
    if (eng.error) errors.engagements = eng.error;
    if (den.error) errors.denominator = den.error;
    if (eng.value == null || den.value == null) {
      return { errors, result: null };
    }

    return {
      errors,
      result: calculateSingleER(input.mode, eng.value, den.value),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate engagement rate.' },
      result: null,
    };
  }
}
