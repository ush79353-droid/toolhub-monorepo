import { calculateLitersPerMinute } from './calculation';
import type {
  LitersPerMinuteFieldErrors,
  LitersPerMinuteInput,
  LitersPerMinuteResult,
} from './types';

export interface LitersPerMinuteValidation {
  isValid: boolean;
  errors: LitersPerMinuteFieldErrors;
  result: LitersPerMinuteResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateLitersPerMinuteInput(
  input: LitersPerMinuteInput,
): LitersPerMinuteValidation {
  const V = parseNum(input.volumeL);
  const T = parseNum(input.timeMin);
  const Q = parseNum(input.flowLpm);
  const D = parseNum(input.diameterMm);
  const A = parseNum(input.areaMm2);
  const Vel = parseNum(input.velocityMs);
  const Vq = parseNum(input.volumetricLpm);

  const filled =
    Number(!V.blank) +
    Number(!T.blank) +
    Number(!Q.blank) +
    Number(!D.blank) +
    Number(!A.blank) +
    Number(!Vel.blank) +
    Number(!Vq.blank);
  if (filled < 2 && D.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: LitersPerMinuteFieldErrors = {};
  const opt = (
    key: keyof LitersPerMinuteInput,
    p: ReturnType<typeof parseNum>,
    allowZero: boolean,
  ): number | undefined => {
    if (p.blank) return undefined;
    if (p.invalid || p.value === null) {
      errors[key] = 'Enter a valid number.';
      return undefined;
    }
    if (allowZero ? p.value < 0 : !(p.value > 0)) {
      errors[key] = allowZero
        ? 'Enter a non-negative value.'
        : 'Enter a positive value.';
      return undefined;
    }
    return p.value;
  };

  const volumeL = opt('volumeL', V, true);
  const timeMin = opt('timeMin', T, false);
  const flowLpm = opt('flowLpm', Q, true);
  const diameterMm = opt('diameterMm', D, false);
  const areaMm2 = opt('areaMm2', A, false);
  const velocityMs = opt('velocityMs', Vel, true);
  const volumetricLpm = opt('volumetricLpm', Vq, true);

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateLitersPerMinute({
      volumeL,
      timeMin,
      flowLpm,
      diameterMm,
      areaMm2,
      velocityMs,
      volumetricLpm,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'Could not calculate liters per minute.',
      },
      result: null,
    };
  }
}
