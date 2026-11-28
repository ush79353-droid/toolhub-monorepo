import { pnorm } from './gaussian';
import type { Sex } from './types';
import cdcLengthBoys from './data/cdc-length-boys.json';
import cdcLengthGirls from './data/cdc-length-girls.json';
import cdcStatureBoys from './data/cdc-stature-boys.json';
import cdcStatureGirls from './data/cdc-stature-girls.json';

interface LmsRow {
  age: number;
  L: number;
  M: number;
  S: number;
}

function tableFor(sex: Sex, ageMonths: number): readonly LmsRow[] {
  if (ageMonths < 24) {
    return (sex === 'male' ? cdcLengthBoys : cdcLengthGirls) as LmsRow[];
  }
  return (sex === 'male' ? cdcStatureBoys : cdcStatureGirls) as LmsRow[];
}

function interpolateLms(
  table: readonly LmsRow[],
  ageMonths: number,
): { L: number; M: number; S: number } {
  const first = table[0]!;
  const last = table[table.length - 1]!;
  if (ageMonths <= first.age) return { L: first.L, M: first.M, S: first.S };
  if (ageMonths >= last.age) return { L: last.L, M: last.M, S: last.S };

  let lo = 0;
  let hi = table.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (table[mid]!.age <= ageMonths) lo = mid;
    else hi = mid;
  }
  const a = table[lo]!;
  const b = table[hi]!;
  const denom = b.age - a.age;
  if (denom === 0) return { L: a.L, M: a.M, S: a.S };
  const t = (ageMonths - a.age) / denom;
  return {
    L: a.L + t * (b.L - a.L),
    M: a.M + t * (b.M - a.M),
    S: a.S + t * (b.S - a.S),
  };
}

function lmsZScore(measurement: number, L: number, M: number, S: number): number {
  if (S <= 0 || M <= 0 || measurement <= 0) return NaN;
  if (Math.abs(L) < 1e-10) return Math.log(measurement / M) / S;
  return (Math.pow(measurement / M, L) - 1) / (L * S);
}

/** CDC 2000 length (<24 mo) / stature (≥24 mo) height percentile 0–100. */
export function heightPercentile(
  sex: Sex,
  ageMonths: number,
  heightCm: number,
): number {
  if (ageMonths < 0 || ageMonths > 240) return NaN;
  const { L, M, S } = interpolateLms(tableFor(sex, ageMonths), ageMonths);
  const z = lmsZScore(heightCm, L, M, S);
  if (!Number.isFinite(z)) return NaN;
  return pnorm(z) * 100;
}
