/**
 * Omni DNA Ligation Calculator.
 * insertMass = vectorMass × (insertLength / vectorLength) × molarRatio
 * Lengths in kb (or any consistent length unit); masses in ng.
 * https://www.omnicalculator.com/biology/ligation
 */

import type { LigationRatio, LigationResult } from './types';

export const SOURCE_NOTE =
  'Omni: insert ng = vector ng × (insert kb / vector kb) × insert:vector molar ratio.';

export const DISCLAIMER =
  'Lab planning estimate only — verify concentrations and fragment purity experimentally.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateLigation(input: {
  insertLengthKb: number;
  vectorLengthKb: number;
  vectorMassNg: number;
  ratio: LigationRatio;
}): LigationResult {
  const { insertLengthKb, vectorLengthKb, vectorMassNg, ratio } = input;
  if (!(insertLengthKb > 0) || !Number.isFinite(insertLengthKb)) {
    throw new Error('Insert length must be a positive number of kb.');
  }
  if (!(vectorLengthKb > 0) || !Number.isFinite(vectorLengthKb)) {
    throw new Error('Vector length must be a positive number of kb.');
  }
  if (!(vectorMassNg > 0) || !Number.isFinite(vectorMassNg)) {
    throw new Error('Vector mass must be a positive number of ng.');
  }
  if (![1, 2, 3, 5, 7].includes(ratio)) {
    throw new Error('Select a supported insert:vector molar ratio.');
  }

  const insertMassNg =
    ((vectorMassNg * insertLengthKb) / vectorLengthKb) * ratio;

  return {
    insertMassNg: round(insertMassNg, 4),
    ratio,
    interpretation: `Use ≈ ${round(insertMassNg, 2)} ng insert for ${vectorMassNg} ng vector at ${ratio}:1 (insert:vector).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
