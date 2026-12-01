/**
 * Heaviness of Smoking Index (HSI).
 * Heatherton TF et al. Measuring the heaviness of smoking: using self-reported
 * time to the first cigarette of the day and number of cigarettes smoked per day.
 * Br J Addict. 1989;84(7):791-799.
 *
 * Time ≤5/6–30/31–60/>60 → 3/2/1/0; CPD ≤10/11–20/21–30/≥31 → 0/1/2/3.
 * Total 0–6. Common bands: 0–1 low, 2–3 moderate, 4–6 high.
 */

import type {
  CigarettesPerDay,
  HsiInput,
  HsiLevel,
  HsiResult,
  TimeToFirst,
} from './types';

export const SOURCE_NOTE =
  'HSI = time-to-first-cigarette + cigarettes/day scores (Heatherton et al., 1989). Educational screening — not a diagnosis.';

export const DISCLAIMER =
  'Educational nicotine-dependence screening score. Seek professional cessation support for treatment decisions.';

export const TIME_OPTIONS: { value: TimeToFirst; label: string; score: number | null }[] = [
  { value: '', label: 'Select', score: null },
  { value: 'within5', label: 'Within 5 minutes', score: 3 },
  { value: '6to30', label: '6–30 minutes', score: 2 },
  { value: '31to60', label: '31–60 minutes', score: 1 },
  { value: 'after60', label: 'After 60 minutes', score: 0 },
];

export const CPD_OPTIONS: {
  value: CigarettesPerDay;
  label: string;
  score: number | null;
}[] = [
  { value: '', label: 'Select', score: null },
  { value: 'le10', label: '≤10', score: 0 },
  { value: '11to20', label: '11–20', score: 1 },
  { value: '21to30', label: '21–30', score: 2 },
  { value: 'ge31', label: '≥31', score: 3 },
];

export function levelForScore(total: number): HsiLevel {
  if (total <= 1) return 'low';
  if (total <= 3) return 'moderate';
  return 'high';
}

export function calculateHsi(input: HsiInput): HsiResult | null {
  const t = TIME_OPTIONS.find((o) => o.value === input.timeToFirst);
  const c = CPD_OPTIONS.find((o) => o.value === input.cigarettesPerDay);
  if (!t || t.score == null || !c || c.score == null) return null;

  const totalScore = t.score + c.score;
  const level = levelForScore(totalScore);
  const interpretation =
    level === 'low'
      ? 'Low heaviness of smoking / nicotine dependence on this index.'
      : level === 'moderate'
        ? 'Moderate heaviness of smoking / nicotine dependence on this index.'
        : 'High heaviness of smoking / nicotine dependence on this index.';

  return {
    totalScore,
    level,
    interpretation,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
