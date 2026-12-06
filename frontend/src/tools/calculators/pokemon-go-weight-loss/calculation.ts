/**
 * Pokémon GO egg-hatching walking estimate → calories → rough weight loss.
 *
 * distance_km = egg_km × egg_count
 * time_h = distance_km / speed_kmh
 *
 * Flat-terrain ShapeSense walking calorie model (0% grade), derived from
 * Margaria walking energy data as published on ShapeSense:
 *   CB = [0.0215·KPH³ − 0.1765·KPH² + 0.8710·KPH + 1.4577] × WKG × T
 * where KPH = km/h, WKG = kg, T = hours, CB = gross kcal.
 *
 * Weight-loss heuristic used by Omni: 7,700 kcal ≈ 1 kg body fat.
 *
 * Rough entertainment estimate only — not medical advice or guaranteed fat loss.
 *
 * Sources:
 * - Omni Pokémon GO Weight Loss Calculator (health/pokemon-go)
 * - ShapeSense Walking Calorie Burn Calculator (0% grade equation)
 */

import type {
  DistanceUnit,
  PokemonGoWeightLossInput,
  PokemonGoWeightLossResult,
  SpeedUnit,
  WeightUnit,
} from './types';

export const KG_PER_LB = 0.45359237;
export const KM_PER_MI = 1.609344;
export const KCAL_PER_KG_FAT = 7700;

export const DISCLAIMER =
  'Rough entertainment estimate assuming flat terrain walking while hatching eggs. Not medical advice and not a guarantee of fat loss. Actual energy use varies.';

export function weightToKg(value: number, unit: WeightUnit): number {
  return unit === 'lb' ? value * KG_PER_LB : value;
}

export function weightFromKg(kg: number, unit: WeightUnit): number {
  return unit === 'lb' ? kg / KG_PER_LB : kg;
}

export function speedToKmh(value: number, unit: SpeedUnit): number {
  return unit === 'mph' ? value * KM_PER_MI : value;
}

export function speedFromKmh(kmh: number, unit: SpeedUnit): number {
  return unit === 'mph' ? kmh / KM_PER_MI : kmh;
}

export function distanceFromKm(km: number, unit: DistanceUnit): number {
  return unit === 'mi' ? km / KM_PER_MI : km;
}

/** ShapeSense 0% grade walking kcal (gross). */
export function walkingCaloriesFlat(
  speedKmh: number,
  weightKg: number,
  timeHours: number,
): number {
  const k = speedKmh;
  const rate =
    0.0215 * k ** 3 - 0.1765 * k ** 2 + 0.871 * k + 1.4577;
  return rate * weightKg * timeHours;
}

export function calculatePokemonGoWeightLoss(
  input: PokemonGoWeightLossInput,
): PokemonGoWeightLossResult | null {
  const weight = Number(input.weight.trim().replace(/,/g, ''));
  const eggs = Number(input.eggCount.trim());
  const speed = Number(input.speed.trim().replace(/,/g, ''));
  if (![weight, eggs, speed].every((n) => Number.isFinite(n))) return null;
  if (weight <= 0 || eggs <= 0 || speed <= 0) return null;
  if (!Number.isInteger(eggs)) return null;

  const weightKg = weightToKg(weight, input.weightUnit);
  const speedKmh = speedToKmh(speed, input.speedUnit);
  // ShapeSense calculator rejects <1 or >7.5 km/h; still compute but callers validate.
  const distanceKm = input.eggTypeKm * eggs;
  const timeHours = distanceKm / speedKmh;
  const calories = walkingCaloriesFlat(speedKmh, weightKg, timeHours);
  const weightLostKg = calories / KCAL_PER_KG_FAT;

  return {
    distanceKm,
    timeHours,
    timeMinutesTotal: timeHours * 60,
    calories,
    weightLostKg,
    weightLostLb: weightLostKg / KG_PER_LB,
    speedKmh,
    weightKg,
    disclaimer: DISCLAIMER,
  };
}
