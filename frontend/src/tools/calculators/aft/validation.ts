import { calculateAft, kgToLb, lbToKg, toSeconds } from './calculation';
import type {
  AftFieldErrors,
  AftInput,
  AftResult,
  WeightUnit,
} from './types';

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
  if (minEmpty && secEmpty) return { ok: false, error: 'Enter time' };
  const min = minEmpty ? 0 : parseNum(minRaw);
  const sec = secEmpty ? 0 : parseNum(secRaw);
  if (min == null || sec == null) return { ok: false, error: 'Invalid time' };
  if (min < 0 || sec < 0 || sec >= 60) {
    return { ok: false, error: 'Use min ≥ 0 and sec 0–59' };
  }
  return { ok: true, sec: toSeconds(min, sec) };
}

export function convertWeightDisplay(
  raw: string,
  from: WeightUnit,
  to: WeightUnit,
): string {
  if (from === to) return raw;
  const n = parseNum(raw);
  if (n == null) return raw;
  const lb = from === 'lb' ? n : kgToLb(n);
  const next = to === 'lb' ? lb : lbToKg(lb);
  return String(Math.round(next * 100) / 100);
}

export function validateAndCalculate(
  input: AftInput,
): { ok: true; result: AftResult } | { ok: false; errors: AftFieldErrors } {
  const errors: AftFieldErrors = {};

  const dl = parseNum(input.deadlift);
  if (dl == null || dl <= 0) errors.deadlift = 'Enter a positive deadlift';

  const hrp = parseNum(input.pushUps);
  if (hrp == null || hrp < 0 || !Number.isInteger(hrp)) {
    errors.pushUps = 'Enter whole-number reps';
  }

  const sdc = parseMinSec(input.sdcMin, input.sdcSec);
  if (!sdc.ok) errors.sdc = sdc.error;

  const plk = parseMinSec(input.plankMin, input.plankSec);
  if (!plk.ok) errors.plank = plk.error;

  let runSec: number | null = null;
  let altSec: number | null = null;
  if (input.medicalAlternate) {
    const alt = parseMinSec(input.altMin, input.altSec);
    if (!alt.ok) errors.alternate = alt.error;
    else altSec = alt.sec;
  } else {
    const run = parseMinSec(input.runMin, input.runSec);
    if (!run.ok) errors.run = run.error;
    else runSec = run.sec;
  }

  if (Object.keys(errors).length) return { ok: false, errors };

  const deadliftLb =
    input.deadliftUnit === 'lb' ? dl! : kgToLb(dl!);

  return {
    ok: true,
    result: calculateAft({
      ageBand: input.ageBand,
      standard: input.standard,
      sex: input.sex,
      deadliftLb,
      pushUps: hrp!,
      sdcSec: sdc.ok ? sdc.sec : 0,
      plankSec: plk.ok ? plk.sec : 0,
      runSec,
      medicalAlternate: input.medicalAlternate,
      alternateKind: input.alternateKind,
      altSec,
    }),
  };
}
