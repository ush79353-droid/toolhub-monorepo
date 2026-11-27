/**
 * APACHE II score — Knaus WA et al. Crit Care Med. 1985;13(10):818-829.
 * Educational only. Worst values in first 24 h; GCS points = 15 − GCS.
 * FiO₂ ≥ 0.5 → A–a gradient table; FiO₂ < 0.5 → PaO₂ table.
 * Creatinine points doubled only for acute renal failure.
 */

import type { ApacheIiInput, ApacheIiResult, PaO2Band } from './types';

export const SOURCE_NOTE =
  'Knaus WA, Draper EA, Wagner DP, Zimmerman JE. APACHE II: a severity of disease classification system. Crit Care Med. 1985;13(10):818-829.';

export const DISCLAIMER =
  'Educational severity score only — not a mortality prediction for individual care or a substitute for clinical judgment.';

export function toCelsius(value: number, unit: 'C' | 'F'): number {
  return unit === 'C' ? value : ((value - 32) * 5) / 9;
}

function scoreTempC(t: number): number {
  if (t >= 41) return 4;
  if (t >= 39) return 3;
  if (t >= 38.5) return 1;
  if (t >= 36) return 0;
  if (t >= 34) return 1;
  if (t >= 32) return 2;
  if (t >= 30) return 3;
  return 4;
}

function scoreMap(map: number): number {
  if (map >= 160) return 4;
  if (map >= 130) return 3;
  if (map >= 110) return 2;
  if (map >= 70) return 0;
  if (map >= 50) return 2;
  return 4;
}

function scoreHr(hr: number): number {
  if (hr >= 180) return 4;
  if (hr >= 140) return 3;
  if (hr >= 110) return 2;
  if (hr >= 70) return 0;
  if (hr >= 55) return 2;
  if (hr >= 40) return 3;
  return 4;
}

function scoreRr(rr: number): number {
  if (rr >= 50) return 4;
  if (rr >= 35) return 3;
  if (rr >= 25) return 1;
  if (rr >= 12) return 0;
  if (rr >= 10) return 1;
  if (rr >= 6) return 2;
  return 4;
}

function scoreAa(aa: number): number {
  if (aa >= 500) return 4;
  if (aa >= 350) return 3;
  if (aa >= 200) return 2;
  return 0;
}

function scorePao2Band(band: PaO2Band): number {
  switch (band) {
    case 'gt70':
      return 0;
    case '61-70':
      return 1;
    case '55-60':
      return 3;
    case 'lt55':
      return 4;
  }
}

function scorePh(ph: number): number {
  if (ph >= 7.7) return 4;
  if (ph >= 7.6) return 3;
  if (ph >= 7.5) return 1;
  if (ph >= 7.33) return 0;
  if (ph >= 7.25) return 2;
  if (ph >= 7.15) return 3;
  return 4;
}

function scoreNa(na: number): number {
  if (na >= 180) return 4;
  if (na >= 160) return 3;
  if (na >= 155) return 2;
  if (na >= 150) return 1;
  if (na >= 130) return 0;
  if (na >= 120) return 2;
  if (na >= 111) return 3;
  return 4;
}

function scoreK(k: number): number {
  if (k >= 7) return 4;
  if (k >= 6) return 3;
  if (k >= 5.5) return 1;
  if (k >= 3.5) return 0;
  if (k >= 3) return 1;
  if (k >= 2.5) return 2;
  return 4;
}

function scoreCreatinine(cr: number, acute: boolean): number {
  let pts: number;
  if (cr >= 3.5) pts = 4;
  else if (cr >= 2) pts = 3;
  else if (cr >= 1.5) pts = 2;
  else if (cr >= 0.6) pts = 0;
  else pts = 2;
  return acute ? pts * 2 : pts;
}

function scoreHct(h: number): number {
  if (h >= 60) return 4;
  if (h >= 50) return 2;
  if (h >= 46) return 1;
  if (h >= 30) return 0;
  if (h >= 20) return 2;
  return 4;
}

/** WBC as ×10³/µL (e.g. 15 = 15,000/µL). */
function scoreWbcX1000(w: number): number {
  if (w >= 40) return 4;
  if (w >= 20) return 2;
  if (w >= 15) return 1;
  if (w >= 3) return 0;
  if (w >= 1) return 2;
  return 4;
}

export function agePoints(age: number): number {
  if (age <= 44) return 0;
  if (age <= 54) return 2;
  if (age <= 64) return 3;
  if (age <= 74) return 5;
  return 6;
}

export function chronicHealthPoints(
  organInsufficiency: boolean,
  surgeryCategory: 'none' | 'elective' | 'emergency',
): number {
  if (!organInsufficiency) return 0;
  if (surgeryCategory === 'elective') return 2;
  // Non-operative or emergency postoperative
  return 5;
}

export function calculateApacheIi(input: ApacheIiInput): ApacheIiResult | null {
  if (
    input.age == null ||
    input.organInsufficiency == null ||
    input.renalFailure == null ||
    input.temperature == null ||
    input.gcs == null ||
    input.map == null ||
    input.heartRate == null ||
    input.respiratoryRate == null ||
    input.fio2Branch == null ||
    input.hematocrit == null ||
    input.wbcPerUl == null ||
    input.arterialPh == null ||
    input.potassium == null ||
    input.sodium == null ||
    input.creatinine == null
  ) {
    return null;
  }

  if (input.organInsufficiency === 'yes' && input.surgeryCategory === 'none') {
    return null;
  }

  if (input.fio2Branch === 'lt50' && input.pao2Band == null) return null;
  if (input.fio2Branch === 'gte50' && input.aaGradient == null) return null;

  if (input.gcs < 3 || input.gcs > 15) return null;

  const tempC = toCelsius(input.temperature, input.temperatureUnit);
  const oxy =
    input.fio2Branch === 'gte50'
      ? scoreAa(input.aaGradient!)
      : scorePao2Band(input.pao2Band!);

  const gcsPoints = 15 - Math.round(input.gcs);
  const acute =
    scoreTempC(tempC) +
    scoreMap(input.map) +
    scoreHr(input.heartRate) +
    scoreRr(input.respiratoryRate) +
    oxy +
    scorePh(input.arterialPh) +
    scoreNa(input.sodium) +
    scoreK(input.potassium) +
    scoreCreatinine(input.creatinine, input.renalFailure === 'acute') +
    scoreHct(input.hematocrit) +
    scoreWbcX1000(input.wbcPerUl / 1000) +
    gcsPoints;

  const agePts = agePoints(input.age);
  const chPts = chronicHealthPoints(
    input.organInsufficiency === 'yes',
    input.surgeryCategory,
  );
  const total = acute + agePts + chPts;

  return {
    total,
    acutePhysiology: acute,
    agePoints: agePts,
    chronicHealthPoints: chPts,
    gcsPoints,
    explanation: `APS ${acute} + age ${agePts} + chronic health ${chPts} = ${total} (max published scale 71).`,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
