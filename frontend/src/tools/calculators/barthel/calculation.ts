/**
 * Barthel Index of Activities of Daily Living (Mahoney & Barthel, 1965).
 *
 * Ten observed ADL items summed to 0–100 (five-point increments).
 *
 * Interpretation bands follow the reference article table (Omni Calculator /
 * common educational wording; versions vary in the literature):
 * - 100: Independent
 * - 91–99: Slightly dependent
 * - 61–90: Moderately dependent
 * - 21–60: Severely dependent
 * - 0–20: Totally dependent
 *
 * Note: build prompt listed alternate 80/60/40/20 cutoffs; those differ from
 * the screenshot article and are not used here.
 *
 * Source: Shirley Ryan AbilityLab Rehabilitation Measures — Barthel Index
 * https://www.sralab.org/rehabilitation-measures/barthel-index
 *
 * Educational ADL summary only — not a diagnosis or determination of safe
 * independent living.
 */

import type {
  BarthelBand,
  BarthelInput,
  BarthelItem,
  BarthelItemScore,
  BarthelResult,
} from './types';
import { BARTHEL_ITEMS } from './types';

export const ITEM_LABELS: Record<BarthelItem, string> = {
  feeding: 'Feeding',
  bathing: 'Bathing',
  grooming: 'Grooming',
  dressing: 'Dressing',
  bowelControl: 'Bowel control',
  bladderControl: 'Bladder control',
  toiletUse: 'Toilet use',
  transfers: 'Transfers',
  mobility: 'Mobility',
  stairs: 'Stairs',
};

export type BarthelOption<T extends number> = { value: T; label: string };

function opt<T extends number>(value: T, label: string): BarthelOption<T> {
  return { value, label };
}

export const ITEM_OPTIONS = {
  feeding: [
    opt(10, 'Independent, food within reach'),
    opt(5, 'Needs help with cutting, spreading butter, etc.'),
    opt(0, 'Unable'),
  ],
  bathing: [
    opt(5, 'Independent or in shower'),
    opt(0, 'Unable'),
  ],
  grooming: [
    opt(5, 'Independent (face, hair, teeth, shaving)'),
    opt(0, 'Unable'),
  ],
  dressing: [
    opt(10, 'Independent, including buttons, zips, laces'),
    opt(5, 'Needs help'),
    opt(0, 'Unable'),
  ],
  bowelControl: [
    opt(10, 'Continent'),
    opt(5, 'Occasional accident (once per week)'),
    opt(0, 'Incontinent, or needs enema'),
  ],
  bladderControl: [
    opt(10, 'Continent, for more than 7 days'),
    opt(5, 'Occasional accident (max 2 in 24 hours)'),
    opt(0, 'Incontinent, or catheterized'),
  ],
  toiletUse: [
    opt(10, 'Independent'),
    opt(5, 'Needs help'),
    opt(0, 'Unable'),
  ],
  transfers: [
    opt(15, 'Independent'),
    opt(10, 'Needs minor help (verbal or physical)'),
    opt(5, 'Needs major help (1 or 2 people, physical)'),
    opt(0, 'Unable, sit on bed'),
  ],
  mobility: [
    opt(15, 'Independent (may use aid)'),
    opt(10, 'Walks with help (1 person, verbal or physical)'),
    opt(5, 'Wheelchair independent, including corners'),
    opt(0, 'Immobile / <50 yards'),
  ],
  stairs: [
    opt(10, 'Independent'),
    opt(5, 'Needs help'),
    opt(0, 'Unable'),
  ],
} as const;

export const DAILY_ACTIVITY_ITEMS: readonly BarthelItem[] = [
  'feeding',
  'bathing',
  'grooming',
  'dressing',
];

export const HYGIENE_ITEMS: readonly BarthelItem[] = [
  'bowelControl',
  'bladderControl',
  'toiletUse',
];

export const MOBILITY_ITEMS: readonly BarthelItem[] = [
  'transfers',
  'mobility',
  'stairs',
];

export function sumBarthelPoints(input: BarthelInput): number {
  return BARTHEL_ITEMS.reduce((sum, key) => sum + (input[key] ?? 0), 0);
}

export function classifyBarthel(total: number): BarthelBand | null {
  if (!Number.isFinite(total) || total < 0 || total > 100) return null;
  if (total === 100) return 'independent';
  if (total >= 91) return 'slightlyDependent';
  if (total >= 61) return 'moderatelyDependent';
  if (total >= 21) return 'severelyDependent';
  if (total >= 0) return 'totallyDependent';
  return null;
}

const BAND_LABEL: Record<BarthelBand, string> = {
  independent: 'Independent',
  slightlyDependent: 'Slightly dependent',
  moderatelyDependent: 'Moderately dependent',
  severelyDependent: 'Severely dependent',
  totallyDependent: 'Totally dependent',
};

export function bandLabel(band: BarthelBand): string {
  return BAND_LABEL[band];
}

export function itemScoresFromInput(
  input: BarthelInput,
): BarthelItemScore[] {
  return BARTHEL_ITEMS.map((key) => ({
    key,
    label: ITEM_LABELS[key],
    points: input[key] as number,
  }));
}

/** Screenshot fixture: all most-independent options → total 100. */
export function maximumIndependenceInput(): BarthelInput {
  return {
    feeding: 10,
    bathing: 5,
    grooming: 5,
    dressing: 10,
    bowelControl: 10,
    bladderControl: 10,
    toiletUse: 10,
    transfers: 15,
    mobility: 15,
    stairs: 10,
  };
}

export function calculateBarthel(input: BarthelInput): BarthelResult | null {
  const total = sumBarthelPoints(input);
  const band = classifyBarthel(total);
  if (!band) return null;
  return {
    itemScores: itemScoresFromInput(input),
    total,
    band,
    bandLabel: bandLabel(band),
    disclaimer:
      'Educational Barthel Index summary. This is an assessment aid, not a diagnosis, discharge plan, or proof that someone can live alone safely.',
  };
}