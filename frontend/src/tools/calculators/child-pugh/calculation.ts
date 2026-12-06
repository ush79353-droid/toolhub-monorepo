/**
 * Modified Child–Pugh score using INR (instead of original prothrombin time).
 *
 * Five domains scored 1–3; total 5–15 → Class A (5–6), B (7–9), C (10–15).
 *
 * Sources:
 * - Pugh et al. 1973 (original PT-based Child–Pugh)
 * - StatPearls Child-Pugh overview: https://www.ncbi.nlm.nih.gov/books/NBK542308/
 *
 * Educational severity class — not a diagnosis, transplant listing decision,
 * or individualized survival prediction.
 */

import type { ChildPughClass, ChildPughResult, ScorePoint } from './types';

export function sumChildPughPoints(points: readonly ScorePoint[]): number {
  return points.reduce((sum, p) => sum + p, 0);
}

export function classifyChildPugh(total: number): ChildPughClass | null {
  if (total >= 5 && total <= 6) return 'A';
  if (total >= 7 && total <= 9) return 'B';
  if (total >= 10 && total <= 15) return 'C';
  return null;
}

export function calculateChildPugh(input: {
  bilirubin: ScorePoint;
  albumin: ScorePoint;
  inr: ScorePoint;
  ascites: ScorePoint;
  encephalopathy: ScorePoint;
}): ChildPughResult | null {
  const total = sumChildPughPoints([
    input.bilirubin,
    input.albumin,
    input.inr,
    input.ascites,
    input.encephalopathy,
  ]);
  const childClass = classifyChildPugh(total);
  if (!childClass) return null;
  return {
    total,
    childClass,
    disclaimer:
      'Educational modified Child–Pugh class (INR-based). Not a diagnosis, transplant recommendation, or individualized prognosis.',
  };
}
