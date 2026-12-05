/**
 * ESS-CHAD (Epworth Sleepiness Scale for Children and Adolescents).
 *
 * Eight child/adolescent situations scored 0–3; total 0–24.
 * Incomplete forms invalid. Educational screening only — not a diagnosis.
 *
 * Interpretation bands commonly shown with ESS totals (same numeric bands
 * as adult educational displays; pediatric clinical cutoffs may differ):
 * 0–5 lower normal; 6–10 higher normal; 11–12 mild; 13–15 moderate; 16–24 severe.
 *
 * Sources: https://epworthsleepinessscale.com/ (ESS-CHAD); Johns / ESS-CHAD
 * validation literature. Commercial use may require a license.
 */

import type {
  PediatricEpworthAnswer,
  PediatricEpworthBandId,
  PediatricEpworthInput,
  PediatricEpworthItem,
  PediatricEpworthResult,
} from './types';

export const ITEMS: readonly PediatricEpworthItem[] = [
  'reading',
  'watching',
  'classroom',
  'passenger',
  'lyingDown',
  'talking',
  'afterLunch',
  'eating',
] as const;

export const ITEM_LABELS: Record<PediatricEpworthItem, string> = {
  reading: 'Sitting and reading',
  watching: 'Watching TV or a video',
  classroom: 'Sitting in a classroom in the morning',
  passenger: 'Sitting in a car/bus for half an hour',
  lyingDown: 'Lying down to rest or nap',
  talking: 'Sitting and talking to someone',
  afterLunch: 'Sitting quietly alone after lunch',
  eating: 'Sitting and eating a meal',
};

export const ANSWER_OPTIONS: {
  value: PediatricEpworthAnswer;
  label: string;
}[] = [
  { value: '', label: 'Select' },
  { value: '0', label: 'Never (0)' },
  { value: '1', label: 'Slight (1)' },
  { value: '2', label: 'Moderate (2)' },
  { value: '3', label: 'High (3)' },
];

export function pointsFromAnswer(
  answer: PediatricEpworthAnswer,
): number | null {
  if (answer === '') return null;
  const n = Number(answer);
  if (!Number.isInteger(n) || n < 0 || n > 3) return null;
  return n;
}

export function bandForTotal(total: number): {
  bandId: PediatricEpworthBandId;
  bandLabel: string;
} {
  if (total <= 5) {
    return {
      bandId: 'lowerNormal',
      bandLabel: 'Lower normal daytime sleepiness',
    };
  }
  if (total <= 10) {
    return {
      bandId: 'higherNormal',
      bandLabel: 'Higher normal daytime sleepiness',
    };
  }
  if (total <= 12) {
    return {
      bandId: 'mildExcessive',
      bandLabel: 'Mild excessive daytime sleepiness',
    };
  }
  if (total <= 15) {
    return {
      bandId: 'moderateExcessive',
      bandLabel: 'Moderate excessive daytime sleepiness',
    };
  }
  return {
    bandId: 'severeExcessive',
    bandLabel: 'Severe excessive daytime sleepiness',
  };
}

export function calculatePediatricEpworth(
  input: PediatricEpworthInput,
): PediatricEpworthResult | null {
  let total = 0;
  for (const key of ITEMS) {
    const pts = pointsFromAnswer(input[key]);
    if (pts === null) return null;
    total += pts;
  }
  const { bandId, bandLabel } = bandForTotal(total);
  return {
    total,
    bandId,
    bandLabel,
    disclaimer:
      'Educational ESS-CHAD total for children/adolescents — not a sleep-disorder diagnosis. Clinical cutoffs may differ by age and clinic; seek pediatric care for persistent sleepiness.',
  };
}
