/**
 * Target heart rate (Karvonen / heart-rate reserve method).
 *
 *   maxHR = 220 − age
 *   reserve = maxHR − restingHR
 *   target = restingHR + intensityFraction × reserve
 *
 * Fox SM 3rd, Naughton JP, Haskell WL. Physical activity and the prevention
 * of coronary heart disease. Ann Clin Res. 1971;3(6):404-432. (220−age teaching
 * estimate). Karvonen MJ, Kentala E, Mustala O. The effects of training on
 * heart rate. Ann Med Exp Biol Fenn. 1957;35(3):307-315.
 *
 * Intensity teaching zones (Omni Target Heart Rate Calculator / prompt):
 *   Moderate 50–60%; Fat-burning 60–70%; Aerobic 70–80%;
 *   Anaerobic 80–90%; Redline 90–100%.
 *
 * 220−age is a rough population estimate; beta-blockers and conditions change
 * response. Not exercise clearance or medical advice.
 */

import type {
  IntensityZone,
  TargetHeartRateInput,
  TargetHeartRateResult,
} from './types';

export const SOURCE_NOTE =
  'Karvonen: target = resting + intensity × (maxHR − resting), with maxHR ≈ 220 − age (Fox/Haskell teaching estimate). Zones follow common exercise-intensity percentage bands.';

export const DISCLAIMER =
  'Educational estimate only. 220−age and Karvonen targets are approximate; medications (e.g. beta-blockers), fitness, and medical conditions change heart-rate response. Not exercise clearance or medical advice. Inputs stay in this browser session.';

export const ZONE_META: Record<
  IntensityZone,
  { label: string; minPct: number; maxPct: number; defaultPct: number }
> = {
  moderate: {
    label: 'Moderate (50–60%)',
    minPct: 50,
    maxPct: 60,
    defaultPct: 55,
  },
  fatBurning: {
    label: 'Fat-burning (60–70%)',
    minPct: 60,
    maxPct: 70,
    defaultPct: 65,
  },
  aerobic: {
    label: 'Aerobic (70–80%)',
    minPct: 70,
    maxPct: 80,
    defaultPct: 75,
  },
  anaerobic: {
    label: 'Anaerobic (80–90%)',
    minPct: 80,
    maxPct: 90,
    defaultPct: 85,
  },
  redline: {
    label: 'Redline (90–100%)',
    minPct: 90,
    maxPct: 100,
    defaultPct: 95,
  },
};

export function maxHeartRateFox(ageYears: number): number {
  return 220 - ageYears;
}

export function heartRateReserve(maxHr: number, restingBpm: number): number {
  return maxHr - restingBpm;
}

export function karvonenTarget(
  restingBpm: number,
  reserve: number,
  intensityFraction: number,
): number {
  return restingBpm + intensityFraction * reserve;
}

export function calculateTargetHeartRate(
  input: TargetHeartRateInput,
): TargetHeartRateResult | null {
  const age = Number(input.ageYears.trim());
  const resting = Number(input.restingBpm.trim());
  const pct = Number(input.intensityPercent.trim());
  if (![age, resting, pct].every((n) => Number.isFinite(n))) return null;
  if (age <= 0 || resting <= 0) return null;

  const maxHr = maxHeartRateFox(age);
  const reserve = heartRateReserve(maxHr, resting);
  if (reserve <= 0) return null;

  const fraction = pct / 100;
  const target = karvonenTarget(resting, reserve, fraction);
  const zone = ZONE_META[input.zone];

  return {
    ageYears: age,
    restingBpm: resting,
    maxHr,
    reserve,
    intensityFraction: fraction,
    targetBpm: target,
    targetBpmRounded: Math.round(target),
    zoneLabel: zone.label,
    zoneRangeLabel: `${zone.minPct}–${zone.maxPct}%`,
    interpretation: `At ${pct}% intensity (Karvonen), estimated target heart rate is ${Math.round(target)} bpm (maxHR ${maxHr}, reserve ${reserve}).`,
    disclaimer: DISCLAIMER,
  };
}
