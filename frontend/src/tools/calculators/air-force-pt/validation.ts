import {
  calculateAfpt,
  cmToIn,
  inToCm,
  toSeconds,
} from './calculation';
import type {
  AfptFieldErrors,
  AfptInput,
  AfptResult,
  CircUnit,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function parseMinSec(
  minRaw: string,
  secRaw: string,
): { ok: true; sec: number; minFloat: number } | { ok: false; error: string } {
  const minEmpty = !minRaw.trim();
  const secEmpty = !secRaw.trim();
  if (minEmpty && secEmpty) return { ok: false, error: 'Enter time' };
  const min = minEmpty ? 0 : parseNum(minRaw);
  const sec = secEmpty ? 0 : parseNum(secRaw);
  if (min == null || sec == null) return { ok: false, error: 'Invalid time' };
  if (min < 0 || sec < 0 || sec >= 60) {
    return { ok: false, error: 'Use min ≥ 0 and sec 0–59' };
  }
  const totalSec = toSeconds(min, sec);
  return { ok: true, sec: totalSec, minFloat: totalSec / 60 };
}

export function convertCircDisplay(
  raw: string,
  from: CircUnit,
  to: CircUnit,
): string {
  if (from === to) return raw;
  const n = parseNum(raw);
  if (n == null) return raw;
  const inches = from === 'in' ? n : cmToIn(n);
  const next = to === 'in' ? inches : inToCm(inches);
  return String(Math.round(next * 100) / 100);
}

export function validateAndCalculate(
  input: AfptInput,
): { ok: true; result: AfptResult } | { ok: false; errors: AfptFieldErrors } {
  const errors: AfptFieldErrors = {};

  const circ = parseNum(input.circumference);
  if (circ == null || circ <= 0) {
    errors.circumference = 'Enter abdominal circumference';
  }

  const pu = parseNum(input.pushUps);
  if (pu == null || pu < 0 || !Number.isInteger(pu)) {
    errors.pushUps = 'Enter whole-number push-ups';
  }

  const su = parseNum(input.sitUps);
  if (su == null || su < 0 || !Number.isInteger(su)) {
    errors.sitUps = 'Enter whole-number sit-ups';
  }

  let runSec: number | undefined;
  let walkWeightLb: number | undefined;
  let walkHr: number | undefined;
  let walkTimeMin: number | undefined;

  if (input.aerobic === 'run') {
    const run = parseMinSec(input.runMin, input.runSec);
    if (!run.ok) errors.run = run.error;
    else runSec = run.sec;
  } else {
    const walk = parseMinSec(input.walkMin, input.walkSec);
    if (!walk.ok) errors.walk = walk.error;
    else walkTimeMin = walk.minFloat;
    const w = parseNum(input.walkWeightLb);
    const hr = parseNum(input.walkHr);
    if (w == null || w <= 0) {
      errors.walk = errors.walk ?? 'Enter body weight (lb) for VO₂ walk';
    } else walkWeightLb = w;
    if (hr == null || hr <= 0) {
      errors.walk = errors.walk ?? 'Enter post-walk heart rate';
    } else walkHr = hr;
  }

  if (Object.keys(errors).length) return { ok: false, errors };

  const acInches =
    input.circUnit === 'in' ? circ! : cmToIn(circ!);

  return {
    ok: true,
    result: calculateAfpt({
      ageBand: input.ageBand,
      sex: input.sex,
      acInches,
      pushUps: pu!,
      sitUps: su!,
      mode: input.aerobic,
      runSec,
      walkWeightLb,
      walkHr,
      walkTimeMin,
    }),
  };
}
