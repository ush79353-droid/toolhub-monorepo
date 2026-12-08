import { FISH_SPECIES, WEEKLY_SAFE_UG_PER_KG } from './presets';
import type { FishMercuryInput, FishMercuryResult } from './types';

/**
 * Omni Fish Mercury:
 * Hg_μg/serving = ppm × serving_g  (ppm ≈ μg/g in tissue)
 * weekly_safe_μg = 0.7 × body_weight_kg
 * % = Hg_serving / weekly_safe × 100
 * https://www.omnicalculator.com/ecology/fish-mercury
 */

export const SOURCE_NOTE =
  'Omni fish mercury ppm table; weekly safe limit 0.7 µg/kg body weight (EPA-style weekly translation of 0.1 µg/kg/day).';

export const DISCLAIMER =
  'Exposure estimate only — not medical advice. Pregnancy, children, and high-mercury species need public-health guidance beyond this tool.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePos(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) {
    throw new Error(`${label} must be positive.`);
  }
  return n;
}

function parseNonNeg(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be zero or greater.`);
  }
  return n;
}

export function calculateFishMercury(
  input: FishMercuryInput,
): FishMercuryResult {
  const fish = FISH_SPECIES.find((f) => f.id === input.fishId);
  const mercuryPpm = parseNonNeg(input.mercuryPpm, 'mercury concentration');
  const servingG = parsePos(input.servingG, 'serving size');
  const weightKg = parsePos(input.weightKg, 'body weight');

  const mercuryPerServingUg = mercuryPpm * servingG;
  const weeklySafeLimitUg = WEEKLY_SAFE_UG_PER_KG * weightKg;
  const percentOfWeeklyLimit =
    (mercuryPerServingUg / weeklySafeLimitUg) * 100;

  const fishName = fish?.name ?? 'custom fish';

  return {
    fishName,
    mercuryPpm: round(mercuryPpm, 4),
    mercuryPerServingUg: round(mercuryPerServingUg, 2),
    weeklySafeLimitUg: round(weeklySafeLimitUg, 2),
    percentOfWeeklyLimit: round(percentOfWeeklyLimit, 1),
    interpretation: `One ${servingG} g serving of ${fishName} ≈ ${round(mercuryPerServingUg, 1)} µg Hg — ${round(percentOfWeeklyLimit, 1)}% of a ${round(weeklySafeLimitUg, 1)} µg weekly reference for ${weightKg} kg.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
