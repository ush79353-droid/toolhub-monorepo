/**
 * Six-parameter Modified Early Warning Score with urine output.
 *
 * Edition: Gardner-Thorpe et al. surgical inpatient MEWS table (Ann R Coll Surg
 * Engl 2006; Table 1), in the Stenhouse/surgical urine-output MEWS lineage.
 * Not Subbe’s five-parameter medical-admission MEWS and not NEWS2.
 *
 * Bands (points):
 * SBP ≤70:3; 71–80:2; 81–100:1; 101–199:0; ≥200:2
 * HR ≤40:2; 41–50:1; 51–100:0; 101–110:1; 111–129:2; >129:3
 * RR ≤8:2; 9–14:0; 15–20:1; 21–29:2; >29:3
 * Temp ≤35:2; 35.1–36:1; 36.1–38:0; 38.1–38.5:1; ≥38.6:2 (°C)
 * Urine nil:3; <0.5 mL/kg/h:2; normal:0
 * AVPU A:0 V:1 P:2 U:3
 */

import type {
  Avpu,
  MewsComponentScores,
  MewsScoreResult,
  UrineOutput,
} from './types';

export const EDITION_NOTE =
  'Gardner-Thorpe et al. surgical six-parameter MEWS with urine (Ann R Coll Surg Engl 2006 Table 1; Stenhouse/surgical lineage). Not Subbe five-parameter MEWS; not NEWS2.';

export const DISCLAIMER =
  'Educational early-warning arithmetic only. Not a substitute for clinical judgment or local escalation protocols.';

export function celsiusFrom(temp: number, unit: 'C' | 'F'): number {
  return unit === 'C' ? temp : ((temp - 32) * 5) / 9;
}

export function scoreSbp(sbp: number): number {
  if (sbp <= 70) return 3;
  if (sbp <= 80) return 2;
  if (sbp <= 100) return 1;
  if (sbp <= 199) return 0;
  return 2;
}

export function scoreHr(hr: number): number {
  if (hr <= 40) return 2;
  if (hr <= 50) return 1;
  if (hr <= 100) return 0;
  if (hr <= 110) return 1;
  if (hr <= 129) return 2;
  return 3;
}

export function scoreRr(rr: number): number {
  if (rr <= 8) return 2;
  if (rr <= 14) return 0;
  if (rr <= 20) return 1;
  if (rr <= 29) return 2;
  return 3;
}

export function scoreTempC(tempC: number): number {
  if (tempC <= 35) return 2;
  if (tempC <= 36) return 1;
  if (tempC <= 38) return 0;
  if (tempC <= 38.5) return 1;
  return 2;
}

export function scoreUrine(urine: UrineOutput): number {
  if (urine === 'none') return 3;
  if (urine === 'reduced') return 2;
  return 0;
}

export function scoreAvpu(avpu: Avpu): number {
  if (avpu === 'alert') return 0;
  if (avpu === 'voice') return 1;
  if (avpu === 'pain') return 2;
  return 3;
}

export function interpretBand(total: number): string {
  if (total < 3) return 'Stable range on common educational charts (<3)';
  if (total <= 4) return 'Intermediate range (3–4); consider closer review';
  return 'Higher range (≥5); often prompts escalation discussion';
}

export function calculateMewsScore(params: {
  sbp: number;
  hr: number;
  tempC: number;
  rr: number;
  urine: UrineOutput;
  avpu: Avpu;
}): MewsScoreResult {
  const components: MewsComponentScores = {
    sbp: scoreSbp(params.sbp),
    hr: scoreHr(params.hr),
    temp: scoreTempC(params.tempC),
    rr: scoreRr(params.rr),
    urine: scoreUrine(params.urine),
    avpu: scoreAvpu(params.avpu),
  };
  const total =
    components.sbp +
    components.hr +
    components.temp +
    components.rr +
    components.urine +
    components.avpu;

  return {
    total,
    components,
    bandLabel: interpretBand(total),
    editionNote: EDITION_NOTE,
    disclaimer: DISCLAIMER,
  };
}
