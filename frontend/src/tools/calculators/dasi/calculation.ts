/**
 * Duke Activity Status Index (DASI) — Hlatky et al. 1989.
 *
 * DASI = Σ item weights for “Yes” (No = 0); max 58.2
 * VO₂peak (mL/kg/min) = 0.43 × DASI + 9.6
 * METs = VO₂peak / 3.5
 *
 * Educational functional-capacity estimate — not a cardiopulmonary diagnosis.
 */

import type { DasiInput, DasiItem, DasiResult, YesNo } from './types';

export const DASI_ITEMS: readonly DasiItem[] = [
  'selfCare',
  'walkIndoors',
  'walkBlocks',
  'climbStairs',
  'run',
  'lightHousework',
  'moderateHousework',
  'heavyHousework',
  'yardwork',
  'sexualRelations',
  'moderateRecreation',
  'strenuousSports',
] as const;

export const DASI_WEIGHTS: Record<DasiItem, number> = {
  selfCare: 2.75,
  walkIndoors: 1.75,
  walkBlocks: 2.75,
  climbStairs: 5.5,
  run: 8.0,
  lightHousework: 2.7,
  moderateHousework: 3.5,
  heavyHousework: 8.0,
  yardwork: 4.5,
  sexualRelations: 5.25,
  moderateRecreation: 6.0,
  strenuousSports: 7.5,
};

export const DASI_LABELS: Record<DasiItem, string> = {
  selfCare: 'Take care of yourself (eating, dressing, bathing)',
  walkIndoors: 'Walk indoors',
  walkBlocks: 'Walk a block or two on level ground',
  climbStairs: 'Climb a flight of stairs or walk up a hill',
  run: 'Run a short distance',
  lightHousework: 'Do light work around the house (dusting, washing dishes)',
  moderateHousework: 'Do moderate work around the house (vacuuming, sweeping)',
  heavyHousework: 'Do heavy work around the house (scrubbing floors, moving furniture)',
  yardwork: 'Do yardwork (raking leaves, weeding, pushing a power mower)',
  sexualRelations: 'Have sexual relations',
  moderateRecreation:
    'Participate in moderate recreational activities (golf, bowling, dancing, doubles tennis)',
  strenuousSports:
    'Participate in strenuous sports (swimming, singles tennis, football, basketball, skiing)',
};

export function yesPoints(value: YesNo, weight: number): number | null {
  if (value === '') return null;
  if (value === 'yes') return weight;
  if (value === 'no') return 0;
  return null;
}

export function calculateDasi(weightsYes: number[]): DasiResult {
  const dasi = weightsYes.reduce((a, b) => a + b, 0);
  const vo2Peak = 0.43 * dasi + 9.6;
  const mets = vo2Peak / 3.5;
  return {
    dasi,
    vo2Peak,
    mets,
    formattedDasi: dasi.toFixed(2).replace(/\.?0+$/, '') === '' ? '0' : Number(dasi.toFixed(2)).toString(),
    formattedVo2: vo2Peak.toFixed(1),
    formattedMets: mets.toFixed(1),
    disclaimer:
      'DASI (Hlatky et al., 1989) estimates functional capacity. Educational only — not a cardiopulmonary diagnosis or exercise prescription.',
  };
}

export function calculateDasiFromInput(input: DasiInput): DasiResult | null {
  const weights: number[] = [];
  for (const key of DASI_ITEMS) {
    const pts = yesPoints(input[key], DASI_WEIGHTS[key]);
    if (pts === null) return null;
    weights.push(pts);
  }
  return calculateDasi(weights);
}
