/**
 * Adult Epworth Sleepiness Scale (ESS) — Johns 1990 / 1997.
 *
 * Eight situations scored 0–3 (Never / Slight / Moderate / High); total 0–24.
 * Incomplete forms are invalid (no interpolation).
 *
 * Educational interpretation bands commonly cited for ESS totals:
 * - 0–5 lower normal
 * - 6–10 higher normal
 * - 11–12 mild excessive
 * - 13–15 moderate excessive
 * - 16–24 severe excessive
 *
 * Sources (accessed 2026-12-04):
 * - https://epworthsleepinessscale.com/about-the-ess/
 * - https://www.cdc.gov/niosh/emres/longhourstraining/scale.html
 *
 * Educational screening aid only — not a sleep-disorder diagnosis.
 * Commercial redistribution of the ESS questionnaire may require a license
 * from the instrument owner; this tool is for educational arithmetic only.
 */

import type {
  EpworthAnswer,
  EpworthBandId,
  EpworthInput,
  EpworthItem,
  EpworthResult,
} from './types';

export const ITEMS: readonly EpworthItem[] = [
  'reading',
  'watchingTv',
  'publicPlace',
  'passenger',
  'lyingDown',
  'talking',
  'afterLunch',
  'inTraffic',
] as const;

export const ITEM_LABELS: Record<EpworthItem, string> = {
  reading: 'Sitting and reading',
  watchingTv: 'Watching TV',
  publicPlace:
    'Sitting inactive in a public place (e.g. a theater or a meeting)',
  passenger: 'As a passenger in a car for an hour without a break',
  lyingDown:
    'Lying down to rest in the afternoon when circumstances permit',
  talking: 'Sitting and talking to someone',
  afterLunch: 'Sitting quietly after a lunch without alcohol',
  inTraffic: 'In a car, while stopped for a few minutes in the traffic',
};

export const ANSWER_OPTIONS: {
  value: EpworthAnswer;
  label: string;
}[] = [
  { value: '', label: 'Select' },
  { value: '0', label: 'Never (0)' },
  { value: '1', label: 'Slight (1)' },
  { value: '2', label: 'Moderate (2)' },
  { value: '3', label: 'High (3)' },
];

export function pointsFromAnswer(answer: EpworthAnswer): number | null {
  if (answer === '') return null;
  if (answer === '0') return 0;
  if (answer === '1') return 1;
  if (answer === '2') return 2;
  if (answer === '3') return 3;
  return null;
}

export function bandForTotal(total: number): {
  bandId: EpworthBandId;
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

export function calculateEpworth(input: EpworthInput): EpworthResult | null {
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
      'Educational ESS total only — not a diagnosis of sleep apnea, narcolepsy, or any sleep disorder. Seek clinical care for persistent daytime sleepiness.',
  };
}
