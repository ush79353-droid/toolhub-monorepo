/**
 * Injury Severity Score (ISS).
 *
 * Baker SP et al. The injury severity score: a method for describing patients
 * with multiple injuries and evaluating emergency care. J Trauma. 1974;14(3):187-196.
 *
 * Take the highest AIS in each of six body regions, square the three largest
 * region scores, and sum. Any AIS 6 ⇒ ISS = 75.
 */

import type { AisGrade, IssInput, IssResult } from './types';

export const SOURCE_NOTE =
  'ISS = sum of squares of the three highest AIS region scores (Baker et al., 1974). AIS 6 in any region → ISS 75. Educational trauma severity index.';

export const DISCLAIMER =
  'Educational Injury Severity Score aid. AIS descriptors are abbreviated for teaching; use licensed AIS coding for clinical documentation.';

export const AIS_OPTIONS: { value: AisGrade; label: string }[] = [
  { value: 0, label: '0 — No injury' },
  { value: 1, label: '1 — Minor' },
  { value: 2, label: '2 — Moderate' },
  { value: 3, label: '3 — Serious' },
  { value: 4, label: '4 — Severe' },
  { value: 5, label: '5 — Critical' },
  { value: 6, label: '6 — Maximal (currently untreatable)' },
];

export function calculateIss(input: IssInput): IssResult {
  const regions = [
    input.headNeck,
    input.face,
    input.chest,
    input.abdomen,
    input.extremities,
    input.external,
  ];
  const maxAis = Math.max(...regions);
  if (maxAis >= 6) {
    return {
      iss: 75,
      topThree: [6],
      maxAis,
      disclaimer: DISCLAIMER,
      sourceNote: SOURCE_NOTE,
    };
  }

  const sorted = [...regions].sort((a, b) => b - a);
  const topThree: number[] = sorted.slice(0, 3);
  const iss = topThree.reduce((sum, a) => sum + a * a, 0);

  return {
    iss,
    topThree,
    maxAis,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
