/**
 * Omni Dog Life Expectancy — breed → published year range lookup.
 * Default breed Great Dane → 7–10 years.
 * https://www.omnicalculator.com/biology/dog-life-expectancy
 */

import {
  DOG_LIFE_EXPECTANCY_BREEDS,
  type DogLifeExpectancyBreed,
} from './breeds';
import type { DogLifeExpectancyResult } from './types';

export const SOURCE_NOTE =
  'Omni Dog Life Expectancy breed chart (201 ranges; Great Dane default 7–10 years).';

export const DISCLAIMER =
  'Population average ranges only — not a prediction for an individual dog. Care, genetics, and health vary.';

export function findBreed(breedId: string): DogLifeExpectancyBreed | undefined {
  return DOG_LIFE_EXPECTANCY_BREEDS.find((b) => b.id === breedId);
}

export function calculateDogLifeExpectancy(input: {
  breedId: string;
}): DogLifeExpectancyResult {
  const breed = findBreed(input.breedId);
  if (!breed) {
    throw new Error('Select a breed from the list.');
  }

  const yearsLabel = `${breed.rangeLabel} years`;

  return {
    breedId: breed.id,
    breedName: breed.name,
    low: breed.low,
    high: breed.high,
    rangeLabel: breed.rangeLabel,
    lifeExpectancyDisplay: yearsLabel,
    interpretation: `${breed.name}: typical life expectancy about ${yearsLabel}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
