/**
 * ICH Score (Hemphill et al., 2001).
 *
 * GCS 3–4 → 2; 5–12 → 1; 13–15 → 0
 * Age ≥80 → 1; ICH volume ≥30 mL → 1
 * Intraventricular hemorrhage → 1; infratentorial origin → 1
 * Total 0–6.
 *
 * 30-day mortality from the original San Francisco cohort table
 * (educational display only — not individualized prediction).
 *
 * Hemphill JC 3rd et al. The ICH score: a simple, reliable grading scale
 * for intracerebral hemorrhage. Stroke. 2001;32(4):891-897.
 */

import type { IchScoreInput, IchScoreResult } from './types';

export const SOURCE_NOTE =
  'ICH Score per Hemphill et al., Stroke 2001;32:891–897. Educational grading scale — not individualized prognosis.';

export const DISCLAIMER =
  'Educational ICH severity score. Cohort mortality figures are historical and not a personal prediction or treatment order.';

/** Original cohort approximate 30-day mortality by ICH score. */
export const MORTALITY_30D: Record<number, number> = {
  0: 0,
  1: 13,
  2: 26,
  3: 72,
  4: 97,
  5: 100,
  6: 100,
};

export function gcsPoints(gcs: number): number {
  if (gcs <= 4) return 2;
  if (gcs <= 12) return 1;
  return 0;
}

export function calculateIchScore(
  input: IchScoreInput,
  parsed: { age: number; gcs: number; volumeMl: number },
): IchScoreResult {
  const gcsPts = gcsPoints(parsed.gcs);
  const agePts = parsed.age >= 80 ? 1 : 0;
  const volumePts = parsed.volumeMl >= 30 ? 1 : 0;
  const ivhPts = input.intraventricular ? 1 : 0;
  const infraPts = input.infratentorial ? 1 : 0;
  const totalScore = gcsPts + agePts + volumePts + ivhPts + infraPts;
  const mortality30DayPercent = MORTALITY_30D[totalScore] ?? null;

  return {
    totalScore,
    gcsPoints: gcsPts,
    agePoints: agePts,
    volumePoints: volumePts,
    ivhPoints: ivhPts,
    infratentorialPoints: infraPts,
    mortality30DayPercent,
    mortalityNote:
      mortality30DayPercent != null
        ? `Original Hemphill cohort 30-day mortality for ICH score ${totalScore}: ~${mortality30DayPercent}% (historical educational table).`
        : '',
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
