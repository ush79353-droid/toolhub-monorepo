/**
 * Fagerström Test for Nicotine Dependence (FTND).
 *
 * Heatherton TF, Kozlowski LT, Frecker RC, Fagerström KO. The Fagerström Test
 * for Nicotine Dependence: a revision of the Fagerström Tolerance Questionnaire.
 * Br J Addict. 1991;86(9):1119-1127.
 *
 * Items (0–10 total):
 * 1. Time to first cigarette: ≤5 → 3; 6–30 → 2; 31–60 → 1; >60 → 0
 * 2. Difficulty abstaining where forbidden: Yes → 1; No → 0
 * 3. Cigarette hate most to give up: first in morning → 1; all others → 0
 * 4. Cigarettes/day: ≤10 → 0; 11–20 → 1; 21–30 → 2; ≥31 → 3
 * 5. Smoke more in first hours after waking: Yes → 1; No → 0
 * 6. Smoke when ill in bed most of day: Yes → 1; No → 0
 *
 * Dependence bands (common FTND presentation): 0–2 very low; 3–4 low;
 * 5 medium; 6–7 high; 8–10 very high.
 */

import type {
  CigarettesPerDay,
  DependenceLevel,
  FagerstromInput,
  FagerstromResult,
  TimeToFirst,
} from './types';

export const SOURCE_NOTE =
  'FTND scoring per Heatherton et al., Br J Addict 1991;86:1119–1127 (revision of Fagerström Tolerance Questionnaire). Educational screening aid only.';

export const DISCLAIMER =
  'Educational nicotine-dependence screening score — not a diagnosis or treatment plan. Seek professional advice for cessation support.';

const TIME_SCORE: Record<TimeToFirst, number> = {
  within5: 3,
  '6to30': 2,
  '31to60': 1,
  after60: 0,
};

const CPD_SCORE: Record<CigarettesPerDay, number> = {
  le10: 0,
  '11to20': 1,
  '21to30': 2,
  ge31: 3,
};

export function levelForScore(total: number): DependenceLevel {
  if (total <= 2) return 'very_low';
  if (total <= 4) return 'low';
  if (total === 5) return 'medium';
  if (total <= 7) return 'high';
  return 'very_high';
}

export function interpretationForLevel(level: DependenceLevel): string {
  switch (level) {
    case 'very_low':
      return 'You likely have a very low level of dependence on nicotine.';
    case 'low':
      return 'You likely have a low level of dependence on nicotine.';
    case 'medium':
      return 'You likely have a medium level of dependence on nicotine.';
    case 'high':
      return 'You likely have a high level of dependence on nicotine.';
    case 'very_high':
      return 'You likely have a very high level of dependence on nicotine.';
    case 'not_applicable':
      return 'FTND scoring applies to current smokers. Select Yes if you currently smoke.';
  }
}

export function calculateFagerstrom(input: FagerstromInput): FagerstromResult {
  if (input.smoker === 'no') {
    return {
      totalScore: null,
      level: 'not_applicable',
      interpretation: interpretationForLevel('not_applicable'),
      itemScores: null,
      disclaimer: DISCLAIMER,
      sourceNote: SOURCE_NOTE,
    };
  }

  const itemScores = [
    TIME_SCORE[input.timeToFirst],
    input.difficultForbidden === 'yes' ? 1 : 0,
    input.hateMost === 'firstMorning' ? 1 : 0,
    CPD_SCORE[input.cigarettesPerDay],
    input.moreInMorning === 'yes' ? 1 : 0,
    input.smokeWhenIll === 'yes' ? 1 : 0,
  ];
  const totalScore = itemScores.reduce((a, b) => a + b, 0);
  const level = levelForScore(totalScore);

  return {
    totalScore,
    level,
    interpretation: interpretationForLevel(level),
    itemScores,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
