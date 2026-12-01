/**
 * Revised Trauma Score (Champion et al.).
 * Coded values 0–4 for GCS, SBP, RR bands.
 * Weighted RTS = 0.9368×GCS + 0.7326×SBP + 0.2908×RR
 * Triage RTS = GCS_code + SBP_code + RR_code (0–12)
 */

export const W_GCS = 0.9368;
export const W_SBP = 0.7326;
export const W_RR = 0.2908;

export function calculateRevisedTraumaScore(
  gcsCode: number,
  sbpCode: number,
  rrCode: number,
): {
  weightedRts: number;
  triageRts: number;
  gcsCode: number;
  sbpCode: number;
  rrCode: number;
  formulaNote: string;
  disclaimer: string;
} {
  const weighted =
    W_GCS * gcsCode + W_SBP * sbpCode + W_RR * rrCode;
  return {
    weightedRts: Math.round(weighted * 10000) / 10000,
    triageRts: gcsCode + sbpCode + rrCode,
    gcsCode,
    sbpCode,
    rrCode,
    formulaNote:
      'Weighted RTS = 0.9368×GCS_code + 0.7326×SBP_code + 0.2908×RR_code. Triage RTS is the unweighted sum of codes (0–12).',
    disclaimer:
      'Educational Champion RTS estimate — not a trauma triage protocol or survival guarantee.',
  };
}
