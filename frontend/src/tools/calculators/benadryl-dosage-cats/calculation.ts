/**
 * Educational diphenhydramine (Benadryl) dose estimate for cats.
 * Omni / common teaching dose: 1 mg per lb body weight (≈ 2.2 mg/kg).
 * Liquid UI strength pictured: 12.4 mg / 5 mL; tablets 25 mg; chewables 12.5 mg.
 * Source: https://www.omnicalculator.com/biology/cat-benadryl-dosage
 * Not a prescription — veterinarian confirmation required.
 */

import type { BenadrylDosageCatsResult } from './types';

/** Omni teaching dose: 1 mg diphenhydramine per lb body weight. */
export const MG_PER_LB = 1;
/** Exact kg→lb for FAQ fixtures (international avoirdupois). */
export const LB_PER_KG = 2.2046226218;
/** Equivalent ≈2.2046 mg/kg (often rounded to 2.2 in summaries). */
export const MG_PER_KG = MG_PER_LB * LB_PER_KG;
/** Pictured liquid label: 12.4 mg / 5 mL. */
export const LIQUID_MG_PER_5ML = 12.4;
export const LIQUID_MG_PER_ML = LIQUID_MG_PER_5ML / 5;
export const TABLET_MG = 25;
export const CHEWABLE_MG = 12.5;

export const SOURCE_NOTE =
  'Omni teaching dose 1 mg/lb; liquid 12.4 mg/5 mL; tablets 25 mg; chewables 12.5 mg.';

export const DISCLAIMER =
  'Educational only — not a veterinary prescription. Confirm with a veterinarian. Avoid gel capsules, xylitol, alcohol, and multi-symptom (e.g. Benadryl-D) products. Seek urgent care for anaphylaxis (breathing difficulty, facial swelling, collapse).';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateBenadrylDosageCats(input: {
  weightKg: number;
}): BenadrylDosageCatsResult {
  const { weightKg } = input;
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Cat weight must be a positive number (kg).');
  }

  const doseMg = weightKg * LB_PER_KG * MG_PER_LB;
  const liquidMl = doseMg / LIQUID_MG_PER_ML;
  const tablets25mg = doseMg / TABLET_MG;
  const chewables12_5mg = doseMg / CHEWABLE_MG;

  return {
    doseMg: round(doseMg, 4),
    liquidMl: round(liquidMl, 4),
    tablets25mg: round(tablets25mg, 4),
    chewables12_5mg: round(chewables12_5mg, 4),
    interpretation: `≈ ${round(doseMg, 2)} mg diphenhydramine (1 mg per lb). Frequency only if a veterinarian approves.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
