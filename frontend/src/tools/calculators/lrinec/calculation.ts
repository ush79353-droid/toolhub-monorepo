/**
 * LRINEC — Laboratory Risk Indicator for Necrotizing Fasciitis.
 * Wong CH et al. The LRINEC (Laboratory Risk Indicator for Necrotizing
 * Fasciitis) score: a tool for distinguishing necrotizing fasciitis from
 * other soft tissue infections. Crit Care Med. 2004;32(7):1535-1541.
 *
 * CRP ≥150 mg/L → 4; WBC 15–25 → 1, >25 → 2 (×10⁹/L);
 * Hb 11–13.5 → 1, <11 → 2 (g/dL); Na <135 → 2; Cr >1.6 mg/dL → 2;
 * glucose >180 mg/dL → 1. Total 0–13.
 * Risk bands (Wong): ≤5 low, 6–7 moderate, ≥8 high.
 */

import type { LrinecInput, LrinecResult, LrinecRisk } from './types';

export const SOURCE_NOTE =
  'LRINEC scoring per Wong et al., Crit Care Med 2004;32:1535–1541. Educational screening aid with known limited rule-out sensitivity.';

export const DISCLAIMER =
  'Educational laboratory risk score only. Poor sensitivity as a rule-out; clinical judgment and imaging/surgery decisions are required.';

export function calculateLrinec(input: LrinecInput): LrinecResult {
  let total = 0;
  total += input.crp === 'ge150' ? 4 : 0;
  if (input.wbc === '15to25') total += 1;
  else if (input.wbc === 'gt25') total += 2;
  if (input.hemoglobin === '11to135') total += 1;
  else if (input.hemoglobin === 'lt11') total += 2;
  if (input.sodium === 'lt135') total += 2;
  if (input.creatinine === 'gt16') total += 2;
  if (input.glucose === 'gt180') total += 1;

  let risk: LrinecRisk;
  if (total <= 5) risk = 'low';
  else if (total <= 7) risk = 'moderate';
  else risk = 'high';

  const interpretation =
    risk === 'low'
      ? `LRINEC ${total}: low risk category in the original Wong banding (≤5). This score does not reliably rule out necrotizing infection.`
      : risk === 'moderate'
        ? `LRINEC ${total}: intermediate risk category (6–7). Escalate evaluation per clinical judgment.`
        : `LRINEC ${total}: high risk category (≥8) in the original banding. Still not a substitute for clinical assessment.`;

  return {
    totalScore: total,
    risk,
    interpretation,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
