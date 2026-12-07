/**
 * Omni Dog Quality of Life — sum of six 0–2 domain scores (0–12).
 * Bands: ≤5 low; 6–8 moderate; 9–12 good.
 * https://www.omnicalculator.com/biology/dog-quality-of-life
 */

import { DOG_QOL_DOMAINS } from './domains';
import type {
  DogQolBand,
  DogQualityOfLifeInput,
  DogQualityOfLifeResult,
} from './types';

export const SOURCE_NOTE =
  'Omni Dog Quality of Life: six domains scored 0–2; bands ≤5 / 6–8 / 9–12.';

export const DISCLAIMER =
  'Educational screening only — not a veterinary diagnosis or end-of-life decision. Discuss results with a veterinarian; never automate euthanasia choices.';

export function sumDogQolScores(input: DogQualityOfLifeInput): number {
  return DOG_QOL_DOMAINS.reduce((sum, d) => {
    const v = input[d.id];
    if (v === null) throw new Error('Select an option for every factor.');
    return sum + v;
  }, 0);
}

export function classifyDogQolTotal(total: number): {
  band: DogQolBand;
  label: string;
  interpretation: string;
} {
  if (total <= 5) {
    return {
      band: 'low',
      label: 'Low quality-of-life score',
      interpretation:
        'Unfortunately, this result is low and it may be a reason to consider that your pet is suffering. Talk with a veterinarian promptly.',
    };
  }
  if (total <= 8) {
    return {
      band: 'moderate',
      label: 'May require intervention',
      interpretation:
        "According to these results, your dog's quality of life may require intervention. Consider making an appointment with your veterinarian.",
    };
  }
  return {
    band: 'good',
    label: 'Good quality of life',
    interpretation:
      'This result means that everything is okay, and your dog has a good quality of life — still confirm comfort plans with your veterinarian.',
  };
}

export function calculateDogQualityOfLife(
  input: DogQualityOfLifeInput,
): DogQualityOfLifeResult {
  const total = sumDogQolScores(input);
  if (total < 0 || total > 12) {
    throw new Error('Each domain must be scored 0–2.');
  }
  const { band, label, interpretation } = classifyDogQolTotal(total);
  return {
    total,
    band,
    bandLabel: label,
    interpretation,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
