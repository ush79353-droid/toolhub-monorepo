import { ageToBand, calculateApft, toSeconds } from './calculation';
import type { ApftFieldErrors, ApftInput, ApftResult } from './types';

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
): { ok: true; sec: number } | { ok: false; error: string } {
  const minEmpty = !minRaw.trim();
  const secEmpty = !secRaw.trim();
  if (minEmpty && secEmpty) return { ok: false, error: 'Enter run time' };
  const min = minEmpty ? 0 : parseNum(minRaw);
  const sec = secEmpty ? 0 : parseNum(secRaw);
  if (min == null || sec == null) return { ok: false, error: 'Invalid time' };
  if (min < 0 || sec < 0 || sec >= 60) {
    return { ok: false, error: 'Use min ≥ 0 and sec 0–59' };
  }
  return { ok: true, sec: toSeconds(min, sec) };
}

export function validateAndCalculate(
  input: ApftInput,
): { ok: true; result: ApftResult } | { ok: false; errors: ApftFieldErrors } {
  const errors: ApftFieldErrors = {};

  const age = parseNum(input.ageYears);
  if (age == null || !Number.isInteger(age)) {
    errors.ageYears = 'Enter whole-number age in years';
  } else {
    const band = ageToBand(age);
    if (!band) errors.ageYears = 'Age must be 17–99 for APFT tables';
  }

  const pu = parseNum(input.pushUps);
  if (pu == null || pu < 0 || !Number.isInteger(pu)) {
    errors.pushUps = 'Enter whole-number push-ups';
  }

  const su = parseNum(input.sitUps);
  if (su == null || su < 0 || !Number.isInteger(su)) {
    errors.sitUps = 'Enter whole-number sit-ups';
  }

  const run = parseMinSec(input.runMin, input.runSec);
  if (!run.ok) errors.run = run.error;

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    result: calculateApft({
      ageBand: ageToBand(age!)!,
      sex: input.sex,
      pushUps: pu!,
      sitUps: su!,
      runSec: run.ok ? run.sec : 0,
    }),
  };
}