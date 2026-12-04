/**
 * Fatigue Severity Scale (FSS) — Krupp et al., 1989.
 *
 * Nine statements scored 1–7; global score = mean = sum/9 (range 1–7).
 * Optional total sum 9–63 also reported for transparency.
 * Common literature cut-off: mean ≥ 4 (total ≥ 36) suggests clinically
 * significant fatigue in studied populations — educational only.
 *
 * Sources:
 * - Krupp LB et al. The fatigue severity scale. Arch Neurol. 1989.
 * - ATS PR outcome measures: Fatigue Severity Scale
 *   https://site.thoracic.org/assemblies/pr/outcome-measures/fatigue-test
 *
 * Educational screening aid — not a diagnosis.
 */

import type { FssAnswer, FssInput, FssItem, FssResult } from './types';

export const ITEMS: readonly FssItem[] = [
  'motivation',
  'exercise',
  'easilyFatigued',
  'physicalFunctioning',
  'frequentProblems',
  'sustainedPhysical',
  'duties',
  'disabling',
  'workFamilySocial',
] as const;

export const ITEM_LABELS: Record<FssItem, string> = {
  motivation: 'My motivation is lower when I am fatigued.',
  exercise: 'Exercise brings on my fatigue.',
  easilyFatigued: 'I am easily fatigued.',
  physicalFunctioning: 'Fatigue interferes with my physical functioning.',
  frequentProblems: 'Fatigue causes frequent problems for me.',
  sustainedPhysical: 'My fatigue prevents sustained physical functioning.',
  duties:
    'Fatigue interferes with carrying out certain duties and responsibilities.',
  disabling: 'Fatigue is among my three most disabling symptoms.',
  workFamilySocial:
    'Fatigue interferes with my work, family, or social life.',
};

export const ANSWER_OPTIONS: { value: FssAnswer; label: string }[] = [
  { value: '', label: 'Select' },
  { value: '1', label: '1 — Strongly disagree' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' },
  { value: '5', label: '5' },
  { value: '6', label: '6' },
  { value: '7', label: '7 — Strongly agree' },
];

export function pointsFromAnswer(answer: FssAnswer): number | null {
  if (answer === '') return null;
  const n = Number(answer);
  if (!Number.isInteger(n) || n < 1 || n > 7) return null;
  return n;
}

export function calculateFss(input: FssInput): FssResult | null {
  let total = 0;
  for (const key of ITEMS) {
    const pts = pointsFromAnswer(input[key]);
    if (pts === null) return null;
    total += pts;
  }
  const mean = total / ITEMS.length;
  const aboveThreshold = mean >= 4;
  return {
    mean,
    total,
    aboveThreshold,
    bandLabel: aboveThreshold
      ? 'Mean ≥ 4 — often cited as clinically significant fatigue in FSS literature (educational context).'
      : 'Mean < 4 — below a commonly cited FSS fatigue threshold (educational context).',
    disclaimer:
      'Educational FSS mean/total only — not a diagnosis of chronic fatigue, MS, SLE, or any other condition. Healthy-adult means near ~2.3 are sometimes cited in literature.',
  };
}
