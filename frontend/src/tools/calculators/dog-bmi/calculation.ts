/**
 * Omni Dog BMI: BMI = (mass_kg / 0.45) / (height_cm / 2.54) = mass_lb / height_in
 * Compared to breed healthy ranges from Omni AKC-derived chart.
 * https://www.omnicalculator.com/biology/dog-bmi
 */

import { DOG_BMI_BREEDS } from './breeds';
import type { DogBmiResult, DogBmiStatus } from './types';

export const SOURCE_NOTE =
  'Omni dog BMI = (kg/0.45)/(cm/2.54); breed ranges from Omni AKC-derived chart.';

export const DISCLAIMER =
  'Screening estimate only — not a veterinary diagnosis. Confirm with body condition score and a veterinarian.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function dogBmiFromMetric(weightKg: number, heightCm: number): number {
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Weight must be a positive number (kg).');
  }
  if (!(heightCm > 0) || !Number.isFinite(heightCm)) {
    throw new Error('Height must be a positive number (cm).');
  }
  return weightKg / 0.45 / (heightCm / 2.54);
}

export function calculateDogBmi(input: {
  breedId: string;
  heightCm: number;
  weightKg: number;
}): DogBmiResult {
  const breed = DOG_BMI_BREEDS.find((b) => b.id === input.breedId);
  if (!breed) throw new Error('Select a breed from the list.');

  const bmi = round(dogBmiFromMetric(input.weightKg, input.heightCm), 4);
  let status: DogBmiStatus;
  let statusLabel: string;
  if (bmi < breed.low) {
    status = 'under';
    statusLabel = 'Below healthy range';
  } else if (bmi > breed.high) {
    status = 'over';
    statusLabel = 'Above healthy range';
  } else {
    status = 'healthy';
    statusLabel = 'Within healthy range';
  }

  // Omni article: mixed/other often aims for BMI ≤ 3
  if (breed.id === 'other-mixed' && bmi <= 3 && status === 'healthy') {
    statusLabel = 'Within common mixed-breed guideline (≤3)';
  }

  return {
    bmi,
    breedName: breed.name,
    rangeLow: breed.low,
    rangeHigh: breed.high,
    status,
    statusLabel,
    interpretation: `${breed.name} BMI ${bmi} — ${statusLabel} (chart ${breed.low}–${breed.high}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
