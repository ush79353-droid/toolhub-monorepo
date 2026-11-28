/**
 * qSOFA (Sepsis-3): 1 point each for
 * - altered mentation (GCS < 15)
 * - respiratory rate ≥ 22 /min
 * - systolic BP ≤ 100 mmHg
 * Total 0–3. Score ≥2 suggests higher risk outside ICU (screening only).
 */

export interface QsofaNumericInput {
  gcsAltered: boolean;
  rrHigh: boolean;
  sbpLow: boolean;
}

export function calculateQsofaScore(input: QsofaNumericInput): {
  score: number;
  gcsPoints: number;
  rrPoints: number;
  sbpPoints: number;
  interpretation: string;
  disclaimer: string;
} {
  const gcsPoints = input.gcsAltered ? 1 : 0;
  const rrPoints = input.rrHigh ? 1 : 0;
  const sbpPoints = input.sbpLow ? 1 : 0;
  const score = gcsPoints + rrPoints + sbpPoints;
  const interpretation =
    score >= 2
      ? 'qSOFA ≥2 — associated with greater risk of poor outcomes in non-ICU infected patients (Sepsis-3 screening). Not a diagnosis of sepsis.'
      : 'qSOFA 0–1 — lower bedside risk screen; clinical judgment still required.';
  return {
    score,
    gcsPoints,
    rrPoints,
    sbpPoints,
    interpretation,
    disclaimer:
      'Educational Sepsis-3 qSOFA screen — not a sepsis diagnosis, ICU triage protocol, or substitute for clinical assessment.',
  };
}
