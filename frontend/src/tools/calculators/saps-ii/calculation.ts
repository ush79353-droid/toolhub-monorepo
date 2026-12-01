/**
 * SAPS II points + hospital mortality (Le Gall et al., JAMA 1993).
 * logit = −7.7631 + 0.0737×S + 0.9971×ln(S+1)
 * mortality = e^logit / (1 + e^logit)
 */

import type { AdmissionType, ChronicDisease } from './types';

export function fahrenheitToCelsius(f: number): number {
  return ((f - 32) * 5) / 9;
}

export function agePoints(age: number): number {
  if (age < 40) return 0;
  if (age < 60) return 7;
  if (age < 70) return 12;
  if (age < 75) return 15;
  if (age < 80) return 16;
  return 18;
}

export function hrPoints(hr: number): number {
  if (hr < 40) return 11;
  if (hr < 70) return 2;
  if (hr < 120) return 0;
  if (hr < 160) return 4;
  return 7;
}

export function sbpPoints(sbp: number): number {
  if (sbp < 70) return 13;
  if (sbp < 100) return 5;
  if (sbp < 200) return 0;
  return 2;
}

export function tempPointsCelsius(c: number): number {
  return c >= 39 ? 3 : 0;
}

export function gcsPoints(gcs: number): number {
  if (gcs >= 14) return 0;
  if (gcs >= 11) return 5;
  if (gcs >= 9) return 7;
  if (gcs >= 6) return 13;
  return 26;
}

/** Only scored when ventilated/CPAP. */
export function oxygenationPoints(pao2Fio2: number): number {
  if (pao2Fio2 < 100) return 11;
  if (pao2Fio2 < 200) return 9;
  return 6;
}

export function urinePointsMlDay(ml: number): number {
  if (ml < 500) return 11;
  if (ml < 1000) return 4;
  return 0;
}

/** Serum urea mmol/L bands. */
export function ureaMmolPoints(mmol: number): number {
  if (mmol < 10) return 0;
  if (mmol < 30) return 6;
  return 10;
}

/** BUN mg/dL → urea mmol/L via ÷2.8 (DocMath / common ICU conversion). */
export function bunMgDlToUreaMmol(bun: number): number {
  return bun / 2.8;
}

export function wbcPoints(wbc: number): number {
  if (wbc < 1) return 12;
  if (wbc >= 20) return 3;
  return 0;
}

export function potassiumPoints(k: number): number {
  if (k < 3 || k >= 5) return 3;
  return 0;
}

export function sodiumPoints(na: number): number {
  if (na < 125) return 5;
  if (na >= 145) return 1;
  return 0;
}

export function bicarbonatePoints(hco3: number): number {
  if (hco3 < 15) return 6;
  if (hco3 < 20) return 3;
  return 0;
}

/** Bilirubin mg/dL. */
export function bilirubinPointsMgDl(bili: number): number {
  if (bili < 4) return 0;
  if (bili < 6) return 4;
  return 9;
}

export function chronicPoints(c: ChronicDisease): number {
  switch (c) {
    case 'metastatic':
      return 9;
    case 'hematologic':
      return 10;
    case 'aids':
      return 17;
    default:
      return 0;
  }
}

export function admissionPoints(a: AdmissionType): number {
  switch (a) {
    case 'medical':
      return 6;
    case 'unscheduled':
      return 8;
    default:
      return 0;
  }
}

export function sapsIiMortalityPercent(score: number): number {
  const logit =
    -7.7631 + 0.0737 * score + 0.9971 * Math.log(score + 1);
  const p = Math.exp(logit) / (1 + Math.exp(logit));
  return Math.round(p * 1000) / 10; // one decimal %
}

export interface SapsIiNumeric {
  age: number;
  hr: number;
  sbp: number;
  tempC: number;
  gcs: number;
  ventilated: boolean;
  pao2Fio2: number | null;
  urineMlDay: number;
  ureaMmol: number;
  sodium: number;
  potassium: number;
  bicarbonate: number;
  bilirubinMgDl: number;
  wbc: number;
  chronic: ChronicDisease;
  admission: AdmissionType;
}

export function calculateSapsIi(input: SapsIiNumeric): {
  totalScore: number;
  mortalityPercent: number;
  formulaNote: string;
  disclaimer: string;
} {
  let score =
    agePoints(input.age) +
    hrPoints(input.hr) +
    sbpPoints(input.sbp) +
    tempPointsCelsius(input.tempC) +
    gcsPoints(input.gcs) +
    urinePointsMlDay(input.urineMlDay) +
    ureaMmolPoints(input.ureaMmol) +
    wbcPoints(input.wbc) +
    potassiumPoints(input.potassium) +
    sodiumPoints(input.sodium) +
    bicarbonatePoints(input.bicarbonate) +
    bilirubinPointsMgDl(input.bilirubinMgDl) +
    chronicPoints(input.chronic) +
    admissionPoints(input.admission);

  if (input.ventilated && input.pao2Fio2 != null) {
    score += oxygenationPoints(input.pao2Fio2);
  }

  return {
    totalScore: score,
    mortalityPercent: sapsIiMortalityPercent(score),
    formulaNote:
      'Le Gall SAPS II point table; mortality % = 100×logistic(−7.7631+0.0737×S+0.9971×ln(S+1)).',
    disclaimer:
      'Educational ICU severity estimate (SAPS II) — not a care protocol or individual prognosis.',
  };
}
