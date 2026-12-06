/**
 * Pace / speed / race-time prediction.
 *
 * Core identities:
 *   pace (sec/km) = time_sec / distance_km
 *   speed (km/h)  = distance_km / (time_sec / 3600)
 *
 * Next-race prediction uses Peter Riegel (Runner's World, 1977), also used by
 * Omni's race predictor:
 *   T2 = T1 × (D2 / D1)^1.06
 *
 * Fixture (prompt / Omni defaults): 5 km in 0:25:00 → 10 km ≈ 0:52:07.
 *
 * Comparison bands are educational six-level pace anchors (sec/km) by sex,
 * calibrated so the prompt default (5 km / 25 min, male) lands on Beginner.
 * They are not proprietary Omni percentile tables.
 *
 * Sources:
 * - Riegel P. Runner's World 1977; Omni race-predictor article.
 * - Omni pace FAQ elite/fast amateur km/h figures (used as elite/fast anchors).
 * - Omni FAQ average human run ≈7.5 mph (12.07008 km/h) for the average band.
 * - World Record / World Class: educational 5K-class paces (not live official tables).
 */

import type {
  DistanceUnit,
  LevelRow,
  PaceInput,
  PaceParts,
  PaceResult,
  PerformanceLevel,
  RacePreset,
  Sex,
} from './types';

export const KM_PER_MI = 1.609344;
export const RIEGEL_EXPONENT = 1.06;

export const PRESET_KM: Record<Exclude<RacePreset, 'custom'>, number> = {
  '1mi': KM_PER_MI,
  '5k': 5,
  '10k': 10,
  '15k': 15,
  half: 21.0975,
  marathon: 42.195,
};

export const PRESET_OPTIONS: {
  value: RacePreset;
  label: string;
}[] = [
  { value: '1mi', label: '1 mile' },
  { value: '5k', label: '5 km' },
  { value: '10k', label: '10 km' },
  { value: '15k', label: '15 km' },
  { value: 'half', label: 'Half marathon' },
  { value: 'marathon', label: 'Marathon' },
  { value: 'custom', label: 'Custom' },
];

/**
 * Educational pace anchors (seconds per km), slower = higher index.
 * Male elite ≈ 15.45 km/h → 233.01 s/km; fast amateur ≈ 13.95 km/h → 258.06 s/km
 * (Omni FAQ). Remaining bands spaced for a six-level legend.
 */
export const LEVEL_PACE_SEC_PER_KM: Record<
  Sex,
  Record<PerformanceLevel, number>
> = {
  male: {
    worldRecord: 155, // educational ~5K WR-class (~12:35/5 km)
    worldClass: 190,
    elite: 233, // ~15.45 km/h (Omni FAQ)
    fast: 258, // ~13.95 km/h (4:18/km; Omni FAQ fast amateur)
    average: 299, // ~12.07 km/h (7.5 mph; Omni FAQ average human)
    beginner: 330, // slower than 5:00/km so 300 s/km → beginner
  },
  female: {
    worldRecord: 175,
    worldClass: 210,
    elite: 263, // ~13.7 km/h (Omni FAQ)
    fast: 314, // ~11.46 km/h (Omni FAQ fast amateur)
    average: 336, // scaled from male 7.5 mph anchor
    beginner: 390,
  },
};

export const LEVEL_ORDER: PerformanceLevel[] = [
  'worldRecord',
  'worldClass',
  'elite',
  'fast',
  'average',
  'beginner',
];

export const LEVEL_LABEL: Record<PerformanceLevel, string> = {
  worldRecord: 'World Record',
  worldClass: 'World Class',
  elite: 'Elite',
  fast: 'Fast',
  average: 'Average',
  beginner: 'Beginner',
};

export const DISCLAIMER =
  'Educational pace, speed, and Riegel race-time estimates only. Comparison bands are illustrative six-level anchors (not official rankings). Predictions assume appropriate training for the target distance.';

export function toKm(distance: number, unit: DistanceUnit): number {
  return unit === 'mi' ? distance * KM_PER_MI : distance;
}

export function fromKm(km: number, unit: DistanceUnit): number {
  return unit === 'mi' ? km / KM_PER_MI : km;
}

export function totalSeconds(
  hours: number,
  minutes: number,
  seconds: number,
): number {
  return hours * 3600 + minutes * 60 + seconds;
}

export function splitSeconds(total: number): PaceParts {
  const safe = Math.max(0, total);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe - hours * 3600 - minutes * 60;
  return { hours, minutes, seconds, totalSeconds: safe };
}

export function paceSecPerKm(timeSec: number, distanceKm: number): number {
  return timeSec / distanceKm;
}

export function speedKmh(distanceKm: number, timeSec: number): number {
  return distanceKm / (timeSec / 3600);
}

/** Riegel: T2 = T1 × (D2/D1)^1.06 */
export function riegelPredict(
  timeSec: number,
  fromKm: number,
  toKm: number,
  exponent = RIEGEL_EXPONENT,
): number {
  if (fromKm <= 0 || toKm <= 0 || timeSec <= 0) return Number.NaN;
  return timeSec * (toKm / fromKm) ** exponent;
}

export function classifyLevel(
  paceSecPerKmValue: number,
  sex: Sex,
): PerformanceLevel {
  const bands = LEVEL_PACE_SEC_PER_KM[sex];
  for (const level of LEVEL_ORDER) {
    if (paceSecPerKmValue <= bands[level]) return level;
  }
  return 'beginner';
}

export function formatPace(secPerUnit: number): string {
  if (!Number.isFinite(secPerUnit) || secPerUnit < 0) return '—';
  const total = Math.round(secPerUnit * 10) / 10;
  const minutes = Math.floor(total / 60);
  const seconds = total - minutes * 60;
  const secStr =
    seconds < 10
      ? `0${seconds.toFixed(seconds % 1 === 0 ? 0 : 1)}`
      : seconds.toFixed(seconds % 1 === 0 ? 0 : 1);
  return `${minutes}:${secStr}`;
}

export function formatDuration(totalSec: number): string {
  const p = splitSeconds(Math.round(totalSec));
  const pad = (n: number) => String(Math.floor(n)).padStart(2, '0');
  return `${p.hours}:${pad(p.minutes)}:${pad(p.seconds)}`;
}

export function formatMeasure(value: number, digits = 4): string {
  return String(Number(value.toFixed(digits)));
}

export function resolveNextDistanceKm(input: PaceInput): number | null {
  if (input.nextPreset !== 'custom') {
    return PRESET_KM[input.nextPreset];
  }
  const raw = Number(input.nextDistance.trim());
  if (!Number.isFinite(raw) || raw <= 0) return null;
  return toKm(raw, input.distanceUnit);
}

export function calculatePace(input: PaceInput): PaceResult | null {
  const distRaw = Number(input.prevDistance.trim());
  const h = Number(input.prevHours.trim() || '0');
  const m = Number(input.prevMinutes.trim() || '0');
  const s = Number(input.prevSeconds.trim() || '0');
  if (!Number.isFinite(distRaw) || distRaw <= 0) return null;
  if (![h, m, s].every((n) => Number.isFinite(n) && n >= 0)) return null;

  const timeSec = totalSeconds(h, m, s);
  if (timeSec <= 0) return null;

  const prevDistanceKm = toKm(distRaw, input.distanceUnit);
  const nextDistanceKm = resolveNextDistanceKm(input);
  if (nextDistanceKm === null || nextDistanceKm <= 0) return null;

  const paceKm = paceSecPerKm(timeSec, prevDistanceKm);
  const paceMi = paceKm * KM_PER_MI;
  const spdKmh = speedKmh(prevDistanceKm, timeSec);
  const spdMph = spdKmh / KM_PER_MI;

  const predictedSec = riegelPredict(
    timeSec,
    prevDistanceKm,
    nextDistanceKm,
  );
  if (!Number.isFinite(predictedSec) || predictedSec <= 0) return null;

  const adjPaceKm = paceSecPerKm(predictedSec, nextDistanceKm);
  const adjPaceMi = adjPaceKm * KM_PER_MI;
  const adjSpdKmh = speedKmh(nextDistanceKm, predictedSec);
  const adjSpdMph = adjSpdKmh / KM_PER_MI;

  const level = classifyLevel(paceKm, input.sex);
  const comparison: LevelRow[] = LEVEL_ORDER.map((lvl, index) => {
    const refPace = LEVEL_PACE_SEC_PER_KM[input.sex][lvl];
    const finishSeconds = refPace * nextDistanceKm;
    return {
      level: lvl,
      label: LEVEL_LABEL[lvl],
      rank: index + 1,
      finishSeconds,
      paceSecPerKm: refPace,
      speedKmh: 3600 / refPace,
    };
  });

  return {
    prevDistanceKm,
    prevTime: splitSeconds(timeSec),
    paceSecPerKm: paceKm,
    paceSecPerMi: paceMi,
    speedKmh: spdKmh,
    speedMph: spdMph,
    nextDistanceKm,
    predicted: splitSeconds(predictedSec),
    adjustedPaceSecPerKm: adjPaceKm,
    adjustedPaceSecPerMi: adjPaceMi,
    adjustedSpeedKmh: adjSpdKmh,
    adjustedSpeedMph: adjSpdMph,
    level,
    levelLabel: LEVEL_LABEL[level],
    comparison,
    disclaimer: DISCLAIMER,
  };
}
