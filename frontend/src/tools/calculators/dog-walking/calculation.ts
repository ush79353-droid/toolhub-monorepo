/**
 * Dog Walking Benefits — estimated calorie burn (educational).
 *
 * Gross energy (Adult Compendium convention, same as calories-burned tool):
 *   kcal = MET × 3.5 × weightKg × minutes / 200
 *
 * Walking METs — 2011 Compendium of Physical Activities (Ainsworth et al.):
 *   Leisurely: 3.0 — code 17130, walking ~2.5 mph, level, slow pace
 *   Brisk:     4.3 — code 17135, walking ~3.5 mph, level, brisk pace
 *
 * Additional play (moderate active play while standing/moving; teaching values
 * aligned with Omni dog-walking-benefits copy and Compendium recreational play):
 *   Fetch:       4.5 — code 15510, basketball, shooting baskets (moderate)
 *   Tug of war:  5.0 — code 18220, resistance training (multiple exercises), moderate
 *
 * Projections assume one walk (+ optional play) per calendar day:
 *   week  = day × 7
 *   month = day × (365 / 12)
 *   year  = day × 365
 *
 * Annual outdoor time (walk only): (walkMinutes / 60) × 365
 *
 * Not medical advice; MET estimates vary by fitness, terrain, and stops.
 */

import type {
  DogWalkingBenefitsResult,
  PlayActivity,
  WalkingPace,
  WeightUnit,
} from './types';

export const LB_TO_KG = 0.45359237;

/** Compendium 17130 */
export const MET_LEISURELY_WALK = 3.0;
/** Compendium 17135 */
export const MET_BRISK_WALK = 4.3;
/** Compendium 15510 (moderate recreational play) */
export const MET_FETCH = 4.5;
/** Vigorous walking / sustained effort teaching proxy (Compendium 17180 ≈ 5.0) */
export const MET_TUG_OF_WAR = 5.0;

export const DAYS_PER_WEEK = 7;
export const DAYS_PER_YEAR = 365;
export const DAYS_PER_MONTH = 365 / 12;

export const DISCLAIMER =
  'Estimated calories from published MET values and body weight. Actual burn varies with terrain, stops, fitness, and intensity. Not a medical or weight-loss prescription.';

export function metForPace(pace: WalkingPace): number {
  return pace === 'brisk' ? MET_BRISK_WALK : MET_LEISURELY_WALK;
}

export function metForPlay(activity: PlayActivity): number | null {
  if (activity === 'none') return null;
  if (activity === 'fetch') return MET_FETCH;
  return MET_TUG_OF_WAR;
}

export function weightToKg(value: number, unit: WeightUnit): number | null {
  if (!Number.isFinite(value) || value <= 0) return null;
  return unit === 'kg' ? value : value * LB_TO_KG;
}

export function durationMinutes(
  hours: number,
  minutes: number,
): number | null {
  const h = Number.isFinite(hours) && hours >= 0 ? hours : 0;
  const m = Number.isFinite(minutes) && minutes >= 0 ? minutes : 0;
  const total = h * 60 + m;
  if (!Number.isFinite(total) || total <= 0) return null;
  return total;
}

/** Gross kcal from MET, body mass, and duration (Compendium × 3.5 convention). */
export function caloriesFromMet(
  met: number,
  weightKg: number,
  minutes: number,
): number | null {
  if (![met, weightKg, minutes].every((n) => Number.isFinite(n) && n > 0)) {
    return null;
  }
  const kcal = (met * 3.5 * weightKg * minutes) / 200;
  return Number.isFinite(kcal) && kcal > 0 ? kcal : null;
}

export function formatKcal(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}

export function formatDurationLabel(walkMinutes: number): string {
  if (!Number.isFinite(walkMinutes) || walkMinutes <= 0) return '—';
  const h = Math.floor(walkMinutes / 60);
  const m = Math.round(walkMinutes % 60);
  if (h <= 0) return `${m} minute${m === 1 ? '' : 's'}`;
  if (m <= 0) return `${h} hour${h === 1 ? '' : 's'}`;
  return `${h} hour${h === 1 ? '' : 's'} and ${m} minute${m === 1 ? '' : 's'}`;
}

export function calculateDogWalkingBenefits(input: {
  pace: WalkingPace;
  weightKg: number;
  walkMinutes: number;
  playActivity: PlayActivity;
  playMinutes: number;
}): DogWalkingBenefitsResult | null {
  const walkMet = metForPace(input.pace);
  const walkKcal = caloriesFromMet(
    walkMet,
    input.weightKg,
    input.walkMinutes,
  );
  if (walkKcal == null) return null;

  const playMet = metForPlay(input.playActivity);
  let playBurn = 0;
  let appliedPlayMet: number | null = null;
  let appliedPlayMinutes = 0;

  if (playMet != null && input.playMinutes > 0) {
    const playKcal = caloriesFromMet(
      playMet,
      input.weightKg,
      input.playMinutes,
    );
    if (playKcal == null) return null;
    playBurn = playKcal;
    appliedPlayMet = playMet;
    appliedPlayMinutes = input.playMinutes;
  }

  const caloriesPerDay = walkKcal + playBurn;
  const caloriesPerWeek = caloriesPerDay * DAYS_PER_WEEK;
  const caloriesPerMonth = caloriesPerDay * DAYS_PER_MONTH;
  const caloriesPerYear = caloriesPerDay * DAYS_PER_YEAR;

  const annualHoursOutside = (input.walkMinutes / 60) * DAYS_PER_YEAR;

  return {
    caloriesPerDay,
    caloriesPerWeek,
    caloriesPerMonth,
    caloriesPerYear,
    formattedCaloriesPerDay: formatKcal(caloriesPerDay),
    formattedCaloriesPerWeek: formatKcal(caloriesPerWeek),
    formattedCaloriesPerMonth: formatKcal(caloriesPerMonth),
    formattedCaloriesPerYear: formatKcal(caloriesPerYear),
    walkMinutesPerDay: input.walkMinutes,
    annualHoursOutside,
    formattedAnnualHoursOutside: Math.round(annualHoursOutside).toLocaleString(
      'en-US',
    ),
    dailyDurationLabel: formatDurationLabel(input.walkMinutes),
    walkMet,
    playMet: appliedPlayMet,
    playMinutes: appliedPlayMinutes,
    disclaimer: DISCLAIMER,
  };
}