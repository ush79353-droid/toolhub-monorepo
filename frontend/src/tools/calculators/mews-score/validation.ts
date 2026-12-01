import { calculateMewsScore, celsiusFrom } from './calculation';
import type {
  MewsScoreFieldErrors,
  MewsScoreInput,
  MewsScoreResult,
} from './types';

export interface MewsScoreValidation {
  errors: MewsScoreFieldErrors;
  result: MewsScoreResult | null;
}

function parsePositive(raw: string, label: string): { ok: true; n: number } | { ok: false; error: string } {
  if (raw.trim() === '') return { ok: false, error: '' };
  const n = Number(raw);
  if (!Number.isFinite(n)) return { ok: false, error: `Enter a valid ${label}.` };
  return { ok: true, n };
}

export function validateMewsScoreInput(
  input: MewsScoreInput,
): MewsScoreValidation {
  const errors: MewsScoreFieldErrors = {};
  if (
    input.sbpRaw.trim() === '' ||
    input.hrRaw.trim() === '' ||
    input.tempRaw.trim() === '' ||
    input.rrRaw.trim() === ''
  ) {
    return { errors: {}, result: null };
  }

  const sbp = parsePositive(input.sbpRaw, 'systolic BP');
  const hr = parsePositive(input.hrRaw, 'heart rate');
  const temp = parsePositive(input.tempRaw, 'temperature');
  const rr = parsePositive(input.rrRaw, 'respiratory rate');

  if (!sbp.ok) errors.sbpRaw = sbp.error || 'Enter systolic BP.';
  if (!hr.ok) errors.hrRaw = hr.error || 'Enter heart rate.';
  if (!temp.ok) errors.tempRaw = temp.error || 'Enter temperature.';
  if (!rr.ok) errors.rrRaw = rr.error || 'Enter respiratory rate.';

  if (Object.keys(errors).length > 0 || !sbp.ok || !hr.ok || !temp.ok || !rr.ok) {
    return { errors, result: null };
  }

  return {
    errors: {},
    result: calculateMewsScore({
      sbp: sbp.n,
      hr: hr.n,
      tempC: celsiusFrom(temp.n, input.tempUnit),
      rr: rr.n,
      urine: input.urine,
      avpu: input.avpu,
    }),
  };
}
