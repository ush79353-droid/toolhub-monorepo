/**
 * DUDIT — Drug Use Disorders Identification Test (Berman et al.).
 *
 * Items 1–9: 0–4. Items 10–11: 0 / 2 / 4. Total 0–44.
 * General-population screening cuts (preliminary): ≥6 men, ≥2 women for
 * probable drug-related problems; ≥25 either sex for probable dependence.
 * Educational screening only — not a diagnosis.
 */

import type { DuditInput, DuditResult, Sex } from './types';

export const SOURCE_NOTE =
  'Berman AH et al. DUDIT manual (Karolinska). Items 1–9 score 0–4; 10–11 score 0/2/4. Cuts ≥6 men / ≥2 women; ≥25 either sex for probable dependence. Educational only.';

export const DISCLAIMER =
  'Educational screening estimate only — not a diagnosis or treatment plan. Discuss concerning scores with a clinician. We do not endorse drug use.';

export function calculateDudit(input: DuditInput): DuditResult {
  const total =
    (input.q1 ?? 0) +
    (input.q2 ?? 0) +
    (input.q3 ?? 0) +
    (input.q4 ?? 0) +
    (input.q5 ?? 0) +
    (input.q6 ?? 0) +
    (input.q7 ?? 0) +
    (input.q8 ?? 0) +
    (input.q9 ?? 0) +
    (input.q10 ?? 0) +
    (input.q11 ?? 0);

  return {
    total,
    interpretation: interpret(total, input.sex),
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}

function interpret(total: number, sex: Sex): string {
  if (total >= 25) {
    return `Score ${total}/44 — at or above 25, probable heavy dependence is suggested in the DUDIT framing; clinical assessment is recommended.`;
  }
  const cut = sex === 'female' ? 2 : 6;
  if (total >= cut) {
    return `Score ${total}/44 — at or above the ${sex} screening cut (≥${cut}), probable drug-related problems may be present; clinical assessment is recommended.`;
  }
  return `Score ${total}/44 — below the ${sex} screening cut (≥${cut}) in the general-population DUDIT framing; this is not a diagnosis.`;
}
