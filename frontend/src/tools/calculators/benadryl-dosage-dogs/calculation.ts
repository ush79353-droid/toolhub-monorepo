/**
 * Educational diphenhydramine (Benadryl) dose estimate for dogs.
 * Common veterinary teaching dose: 2.2 mg/kg (≈ 1 mg/lb), 2–3×/day.
 * Liquid label strength: 12.5 mg / 5 mL; tablets 25 mg; chewables 12.5 mg.
 * Source: https://www.omnicalculator.com/biology/benadryl-dosage-for-dogs
 * Not a prescription — veterinarian confirmation required.
 */

import type { BenadrylDosageDogsResult } from './types';

/** Verified Omni / common US vet teaching rate (mg per kg). */
export const MG_PER_KG = 2.2;
export const LIQUID_MG_PER_ML = 12.5 / 5; // 2.5
export const TABLET_MG = 25;
export const CHEWABLE_MG = 12.5;

export const SOURCE_NOTE =
  'Omni/common teaching dose 2.2 mg/kg (≈1 mg/lb); liquid 12.5 mg/5 mL; tablets 25 mg; chewables 12.5 mg.';

export const DISCLAIMER =
  'Educational only — not a veterinary prescription. Confirm with a veterinarian. Avoid combo human products (xylitol, decongestants). Contraindications can include pregnancy, glaucoma, hypotension, and severe heart disease.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateBenadrylDosageDogs(input: {
  weightKg: number;
}): BenadrylDosageDogsResult {
  const { weightKg } = input;
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Dog weight must be a positive number (kg).');
  }

  const doseMg = weightKg * MG_PER_KG;
  const liquidMl = doseMg / LIQUID_MG_PER_ML;
  const tablets25mg = doseMg / TABLET_MG;
  const chewables12_5mg = doseMg / CHEWABLE_MG;

  return {
    doseMg: round(doseMg, 4),
    liquidMl: round(liquidMl, 4),
    tablets25mg: round(tablets25mg, 4),
    chewables12_5mg: round(chewables12_5mg, 4),
    interpretation: `≈ ${round(doseMg, 2)} mg diphenhydramine (2.2 mg/kg). Typical spacing every 8–12 hours (2–3×/day) only if a vet approves.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
