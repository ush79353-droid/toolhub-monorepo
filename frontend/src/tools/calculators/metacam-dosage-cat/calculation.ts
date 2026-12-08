/**
 * Omni Metacam dosage for cats — educational labeling math.
 * First 24h mg = weight × indication (0.2001 / 0.2 / 0.1 mg/kg).
 * Volume mL = first_mg / 2 (2 mg/mL injectable).
 * Later oral: 0.05 mg/kg; drops = later_mg × 60 (Omni dropper factor).
 * https://www.omnicalculator.com/biology/metacam-dosage-cat
 */

import type { CatMetacamIndication, CatMetacamResult } from './types';

/** Omni dataset mg/kg for first 24 hours. */
export const INDICATION_MG_PER_KG: Record<CatMetacamIndication, number> = {
  postOp: 0.2001,
  acuteMs: 0.2,
  chronicMs: 0.1,
};

export const LATER_MG_PER_KG = 0.05;
export const INJECTABLE_MG_PER_ML = 2;
/** Omni: drops = dose_mg × 60 for oral 0.5 mg/mL Metacam cat suspension. */
export const DROPS_PER_MG = 60;

export const SOURCE_NOTE =
  'Omni cat Metacam: day-1 mg/kg by indication; volume ÷ 2 mg/mL; later 0.05 mg/kg; drops = mg × 60.';

export const DISCLAIMER =
  'Educational only — not a veterinary prescription. Meloxicam is an NSAID; cats are sensitive. Use only under veterinarian direction. Seek urgent care for vomiting, black stool, lethargy, or suspected overdose.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateCatMetacam(input: {
  weightKg: number;
  indication: CatMetacamIndication;
}): CatMetacamResult {
  const { weightKg, indication } = input;
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Cat weight must be a positive number of kilograms.');
  }
  const indicationMgPerKg = INDICATION_MG_PER_KG[indication];
  if (!(indicationMgPerKg > 0)) {
    throw new Error('Select a valid indication.');
  }

  const firstDayMg = weightKg * indicationMgPerKg;
  const firstDayMl = firstDayMg / INJECTABLE_MG_PER_ML;
  const laterMg = weightKg * LATER_MG_PER_KG;
  const laterDrops = laterMg * DROPS_PER_MG;

  return {
    weightKg: round(weightKg, 6),
    indicationMgPerKg,
    firstDayMg: round(firstDayMg, 4),
    firstDayMl: round(firstDayMl, 4),
    laterMg: round(laterMg, 4),
    laterDrops: round(laterDrops, 4),
    interpretation: `First 24h ≈ ${round(firstDayMg, 3)} mg (${round(firstDayMl, 3)} mL of 2 mg/mL). Then ≈ ${round(laterMg, 3)} mg (~${round(laterDrops, 1)} drops of oral suspension) at 0.05 mg/kg.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
