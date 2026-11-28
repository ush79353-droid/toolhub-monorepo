/**
 * Sepsis-3 educational classifier (Singer et al. 2016 framing).
 * Assumes clinician context of suspected infection.
 * Sepsis: organ dysfunction represented here as SOFA ≥2 (or acute rise ≥2 when baseline known).
 * Septic shock: sepsis + vasopressors to keep MAP ≥65 + lactate >2 mmol/L after adequate volume
 * (screen cannot verify “adequate resuscitation” — flagged as possible septic shock).
 * qSOFA ≥2 is a bedside screen, not required for the sepsis definition.
 */

export interface Sepsis3Numeric {
  qsofaHigh: boolean;
  sofaHigh: boolean;
  vasopressors: boolean;
  lactateHigh: boolean; // strictly >2
}

export function calculateSepsis3(input: Sepsis3Numeric): {
  classification: 'not_sepsis' | 'sepsis' | 'septic_shock_possible';
  headline: string;
  detail: string;
  disclaimer: string;
} {
  const sepsis = input.sofaHigh;
  const shockPossible =
    sepsis && input.vasopressors && input.lactateHigh;

  if (shockPossible) {
    return {
      classification: 'septic_shock_possible',
      headline: 'Criteria consistent with septic shock (if infection + adequate resuscitation).',
      detail:
        'SOFA ≥2 with vasopressors for MAP ≥65 mmHg and lactate >2 mmol/L. Confirm suspected infection and that volume resuscitation was adequate — this screen cannot establish those prerequisites.',
      disclaimer:
        'Educational Sepsis-3 framing — not a diagnosis or treatment order. Use linked qSOFA/SOFA tools for scoring.',
    };
  }

  if (sepsis) {
    const qNote = input.qsofaHigh
      ? ' Elevated qSOFA (≥2) supports bedside concern outside ICU but is not required for the Sepsis-3 definition.'
      : ' qSOFA <2 does not exclude sepsis when SOFA rise ≥2 is present.';
    return {
      classification: 'sepsis',
      headline: 'Criteria consistent with sepsis (suspected infection + SOFA ≥2).',
      detail:
        `Acute organ dysfunction proxy: SOFA ≥2 (or acute increase ≥2 when baseline is known).${qNote}`,
      disclaimer:
        'Educational Sepsis-3 framing — not a diagnosis or treatment order. Baseline SOFA may be unassessed on this screen.',
    };
  }

  return {
    classification: 'not_sepsis',
    headline: 'SOFA <2 — Sepsis-3 sepsis definition not met on this screen.',
    detail: input.qsofaHigh
      ? 'qSOFA ≥2 alone is a risk screen for patients with suspected infection outside the ICU; it is not equivalent to a sepsis diagnosis without organ-dysfunction criteria.'
      : 'Continue clinical evaluation if infection is suspected. Lactate ≤2 mmol/L (including exactly 2) does not meet the septic-shock lactate criterion.',
    disclaimer:
      'Educational Sepsis-3 framing — not a diagnosis or treatment order.',
  };
}
