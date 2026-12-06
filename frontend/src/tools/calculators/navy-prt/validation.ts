import { ageToBand, calculateNavyPrt, toSeconds } from './calculation';
import type { NavyPrtFieldErrors, NavyPrtInput, NavyPrtResult } from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

function parseMinSec(
  minRaw: string,
  secRaw: string,
  label: string,
): { ok: true; sec: number } | { ok: false; error: string } {
  const minEmpty = !minRaw.trim();
  const secEmpty = !secRaw.trim();
  if (minEmpty && secEmpty) return { ok: false, error: `Enter ${label} time` };
  const min = minEmpty ? 0 : parseNum(minRaw);
  const sec = secEmpty ? 0 : parseNum(secRaw);
  if (min == null || sec == null) return { ok: false, error: 'Invalid time' };
  if (min < 0 || sec < 0 || sec >= 60) {
    return { ok: false, error: 'Use min ≥ 0 and sec 0–59' };
  }
  return { ok: true, sec: toSeconds(min, sec) };
}

export function validateAndCalculate(
  input: NavyPrtInput,
): { ok: true; result: NavyPrtResult } | { ok: false; errors: NavyPrtFieldErrors } {
  const errors: NavyPrtFieldErrors = {};

  const age = parseNum(input.ageYears);
  if (age == null || !Number.isInteger(age)) {
    errors.ageYears = 'Enter whole-number age in years';
  } else {
    const band = ageToBand(age);
    if (!band) errors.ageYears = 'Age must be 17–99 for Navy PRT tables';
  }

  const pu = parseNum(input.pushUps);
  if (pu == null || pu < 0 || !Number.isInteger(pu)) {
    errors.pushUps = 'Enter whole-number push-ups';
  }

  const plank = parseMinSec(input.plankMin, input.plankSec, 'plank');
  if (!plank.ok) errors.plank = plank.error;

  const cardio = parseMinSec(input.cardioMin, input.cardioSec, 'cardio');
  if (!cardio.ok) errors.cardio = cardio.error;

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    result: calculateNavyPrt({
      sex: input.sex,
      ageBand: ageToBand(age!)!,
      elevation: input.elevation,
      pushUps: pu!,
      plankSec: plank.ok ? plank.sec : 0,
      cardio: input.cardio,
      cardioSec: cardio.ok ? cardio.sec : 0,
    }),
  };
}