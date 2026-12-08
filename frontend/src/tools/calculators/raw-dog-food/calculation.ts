import type { RawDogFoodInput, RawDogFoodResult } from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/**
 * Omni customJs getPercentageDogMass(life_stage, age):
 * adult or age>12 → 0.025
 * puppy age≤4 → 0.08; ≤6 → 0.07; ≤9 → 0.04; ≤12 → 0.03
 * daily kg = percent * bodyWeight
 * component kg = fraction * daily kg
 */
export function massPercentOfBody(
  lifeStage: 'adult' | 'puppy',
  ageMonths: number,
): number {
  if (lifeStage === 'adult' || ageMonths > 12) return 0.025;
  if (ageMonths <= 4) return 0.08;
  if (ageMonths <= 6) return 0.07;
  if (ageMonths <= 9) return 0.04;
  return 0.03;
}

export function calculateRawDogFood(input: RawDogFoodInput): RawDogFoodResult {
  const weight = parseNum(input.bodyWeightKg);
  if (weight === null || weight <= 0) {
    throw new Error('Body weight must be positive.');
  }

  let age = 13;
  if (input.lifeStage === 'puppy') {
    const a = parseNum(input.ageMonths);
    if (a === null || a < 0) {
      throw new Error('Enter puppy age in months.');
    }
    age = a;
  }

  const massPercent = massPercentOfBody(input.lifeStage, age);
  const dailyFoodKg = Math.round(massPercent * weight * 1e6) / 1e6;

  const keys = [
    'muscle',
    'bone',
    'liver',
    'organ',
    'veggie',
    'seeds',
    'fruits',
  ] as const;
  const fracs: Record<(typeof keys)[number], number> = {
    muscle: 0,
    bone: 0,
    liver: 0,
    organ: 0,
    veggie: 0,
    seeds: 0,
    fruits: 0,
  };
  for (const k of keys) {
    const v = parseNum(input[k]);
    if (v === null || v < 0) {
      throw new Error(`Invalid ${k} fraction.`);
    }
    fracs[k] = v;
  }
  const sum = keys.reduce((acc, k) => acc + fracs[k], 0);
  if (Math.abs(sum - 1) > 0.02) {
    throw new Error('Mix fractions must sum to about 1.0 (100%).');
  }

  const part = (f: number) => Math.round(dailyFoodKg * f * 1e6) / 1e6;

  return {
    dailyFoodKg,
    massPercent,
    muscleKg: part(fracs.muscle),
    boneKg: part(fracs.bone),
    liverKg: part(fracs.liver),
    organKg: part(fracs.organ),
    veggieKg: part(fracs.veggie),
    seedsKg: part(fracs.seeds),
    fruitsKg: part(fracs.fruits),
    interpretation: `Feed about ${dailyFoodKg} kg/day (${(massPercent * 100).toFixed(1)}% of body weight).`,
    sourceNote:
      'Omni Raw Dog Food: daily mass = life-stage % × body weight; components = recipe fractions × daily mass.',
    disclaimer:
      'Educational BARF-style estimate only — balance calcium/phosphorus and consult a veterinary nutritionist.',
  };
}
