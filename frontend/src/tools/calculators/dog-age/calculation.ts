/**
 * Omni Dog Age Calculator.
 * Labrador: human = 16 × ln(dog_years) + 31 (Wang/Ideker epigenetic clock).
 * Other: size chart (small/medium/large) for integer ages 0–19 with linear
 * interpolation between years (Omni get_human_years customJs).
 * https://www.omnicalculator.com/biology/dog-age
 */

import type { DogAgeResult, DogSize } from './types';

export const SOURCE_NOTE =
  'Omni: Labrador 16×ln(age)+31; other sizes use Omni 0–19y chart (small/medium/large).';

export const DISCLAIMER =
  'Approximate comparison only — not a biological age assay. Size chart capped at 19 dog years.';

/** Omni data[dogYears] = [small, medium, large] human years. */
export const SIZE_CHART: ReadonlyArray<readonly [number, number, number]> = [
  [0, 0, 0],
  [15, 15, 15],
  [24, 24, 24],
  [28, 28, 28],
  [32, 32, 32],
  [36, 36, 36],
  [40, 42, 45],
  [44, 47, 50],
  [48, 51, 55],
  [52, 56, 61],
  [56, 60, 66],
  [60, 65, 72],
  [64, 69, 77],
  [68, 74, 82],
  [72, 78, 88],
  [76, 83, 93],
  [80, 87, 99],
  [84, 92, 104],
  [88, 96, 109],
  [92, 101, 115],
];

const SIZE_INDEX: Record<DogSize, 0 | 1 | 2> = {
  small: 0,
  medium: 1,
  large: 2,
};

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function labradorDogToHuman(dogYears: number): number {
  if (!(dogYears > 0) || !Number.isFinite(dogYears)) {
    throw new Error('Labrador age must be a positive number of years.');
  }
  if (dogYears > 31) {
    throw new Error('Labrador age is outside the supported research range.');
  }
  return 16 * Math.log(dogYears) + 31;
}

export function labradorHumanToDog(humanYears: number): number {
  if (!(humanYears > 0) || !Number.isFinite(humanYears)) {
    throw new Error('Human age must be a positive number.');
  }
  // human = 16 ln(dog) + 31 → dog = exp((human - 31) / 16)
  const dog = Math.exp((humanYears - 31) / 16);
  if (!(dog > 0) || dog > 31) {
    throw new Error('Human age is outside the Labrador conversion range.');
  }
  return dog;
}

export function otherDogToHuman(dogYears: number, size: DogSize): number {
  if (!(dogYears >= 0) || !Number.isFinite(dogYears)) {
    throw new Error('Dog age must be a non-negative number.');
  }
  if (dogYears > 19) {
    throw new Error('Size chart supports dog ages up to 19 years.');
  }
  const col = SIZE_INDEX[size];
  const lower = Math.floor(dogYears);
  const frac = dogYears - lower;
  if (frac === 0) return SIZE_CHART[lower][col];
  const upper = Math.ceil(dogYears);
  const a = SIZE_CHART[lower][col];
  const b = SIZE_CHART[upper][col];
  return a + frac * (b - a);
}

export function otherHumanToDog(humanYears: number, size: DogSize): number {
  if (!(humanYears >= 0) || !Number.isFinite(humanYears)) {
    throw new Error('Human age must be a non-negative number.');
  }
  const col = SIZE_INDEX[size];
  const maxH = SIZE_CHART[SIZE_CHART.length - 1][col];
  if (humanYears > maxH) {
    throw new Error('Human age is above the size-chart range for this dog size.');
  }
  if (humanYears === 0) return 0;
  for (let i = 0; i < SIZE_CHART.length - 1; i++) {
    const a = SIZE_CHART[i][col];
    const b = SIZE_CHART[i + 1][col];
    if (humanYears >= a && humanYears <= b) {
      if (b === a) return i;
      return i + (humanYears - a) / (b - a);
    }
  }
  throw new Error('Could not invert size chart for this human age.');
}

export function calculateDogAge(input: {
  breed: 'labrador' | 'other';
  size: DogSize;
  direction: 'dog_to_human' | 'human_to_dog';
  value: number;
}): DogAgeResult {
  let dogYears: number;
  let humanYears: number;

  if (input.breed === 'labrador') {
    if (input.direction === 'dog_to_human') {
      dogYears = input.value;
      humanYears = labradorDogToHuman(dogYears);
    } else {
      humanYears = input.value;
      dogYears = labradorHumanToDog(humanYears);
    }
  } else if (input.direction === 'dog_to_human') {
    dogYears = input.value;
    humanYears = otherDogToHuman(dogYears, input.size);
  } else {
    humanYears = input.value;
    dogYears = otherHumanToDog(humanYears, input.size);
  }

  return {
    dogYears: round(dogYears, 6),
    humanYears: round(humanYears, 6),
    interpretation: `${round(dogYears, 2)} dog years ≈ ${round(humanYears, 2)} human years (${input.breed === 'labrador' ? 'Labrador formula' : `${input.size} size chart`}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
