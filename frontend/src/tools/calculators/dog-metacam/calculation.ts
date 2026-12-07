/**
 * Omni Metacam (meloxicam) dosage for dogs — educational labeling math.
 * Day 1: 0.2 mg/kg; maintenance: 0.1 mg/kg.
 * Solution mL = dose_mg / strength_mg_per_mL (0.5 or 1.5).
 * Tablets: Omni half-tablet chart for 1 mg / 2.5 mg; first day = 2 × maintain.
 * https://www.omnicalculator.com/biology/dog-metacam
 */

import type { DogMetacamResult, MetacamSolutionStrength } from './types';

export const FIRST_DAY_MG_PER_KG = 0.2;
export const MAINTENANCE_MG_PER_KG = 0.1;

export const SOURCE_NOTE =
  'Omni/Metacam SPC teaching: 0.2 mg/kg day 1, 0.1 mg/kg thereafter; solution ÷ strength; tablet half-tablet chart.';

export const DISCLAIMER =
  'Educational only — not a veterinary prescription. Metacam is an NSAID; use only under veterinarian direction. Seek urgent care for vomiting, black stool, lethargy, or suspected overdose.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

/** Omni get_tablets_1(weight kg) for 1 mg chewable tablets. */
export function getTablets1mg(weightKg: number): number {
  if (weightKg >= 4 && weightKg <= 7) return 0.5;
  if (weightKg <= 10) return 1;
  if (weightKg <= 15) return 1.5;
  if (weightKg <= 20) return 2;
  return 1;
}

/** Omni get_tablets_25(weight kg) for 2.5 mg chewable tablets. */
export function getTablets25mg(weightKg: number): number {
  if (weightKg > 20 && weightKg <= 25) return 1;
  if (weightKg <= 35) return 1.5;
  if (weightKg <= 50) return 2;
  return 1;
}

export function calculateDogMetacam(input: {
  weightKg: number;
  form: 'solution' | 'tablets';
  solutionStrength: MetacamSolutionStrength;
}): DogMetacamResult {
  const { weightKg, form, solutionStrength } = input;
  if (!(weightKg > 0) || !Number.isFinite(weightKg)) {
    throw new Error('Dog weight must be a positive number of kilograms.');
  }

  const firstDayMg = weightKg * FIRST_DAY_MG_PER_KG;
  const maintenanceMg = weightKg * MAINTENANCE_MG_PER_KG;

  if (form === 'solution') {
    if (solutionStrength !== 0.5 && solutionStrength !== 1.5) {
      throw new Error('Solution strength must be 0.5 or 1.5 mg/mL.');
    }
    const firstDayMl = firstDayMg / solutionStrength;
    const maintenanceMl = maintenanceMg / solutionStrength;
    return {
      kind: 'solution',
      weightKg: round(weightKg, 6),
      firstDayMg: round(firstDayMg, 4),
      maintenanceMg: round(maintenanceMg, 4),
      strengthMgPerMl: solutionStrength,
      firstDayMl: round(firstDayMl, 4),
      maintenanceMl: round(maintenanceMl, 4),
      interpretation: `Day 1 ≈ ${round(firstDayMg, 2)} mg (${round(firstDayMl, 2)} mL); then ≈ ${round(maintenanceMg, 2)} mg (${round(maintenanceMl, 2)} mL) of ${solutionStrength} mg/mL solution.`,
      sourceNote: SOURCE_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (!(weightKg >= 4 && weightKg <= 50)) {
    throw new Error('Tablet chart covers dogs from 4 kg to 50 kg.');
  }

  const use1mgBand = weightKg <= 20;
  const maintainTablets1mg = getTablets1mg(weightKg);
  const maintainTablets25mg = getTablets25mg(weightKg);
  const firstDayTablets1mg = 2 * maintainTablets1mg;
  const firstDayTablets25mg = 2 * maintainTablets25mg;

  const interpretation = use1mgBand
    ? `Day 1 ≈ ${firstDayTablets1mg} × 1 mg tablets; then ≈ ${maintainTablets1mg} × 1 mg (chart). Dose mass ≈ ${round(firstDayMg, 2)} mg then ${round(maintenanceMg, 2)} mg.`
    : `Day 1 ≈ ${firstDayTablets25mg} × 2.5 mg tablets; then ≈ ${maintainTablets25mg} × 2.5 mg (chart). Dose mass ≈ ${round(firstDayMg, 2)} mg then ${round(maintenanceMg, 2)} mg.`;

  return {
    kind: 'tablets',
    weightKg: round(weightKg, 6),
    firstDayMg: round(firstDayMg, 4),
    maintenanceMg: round(maintenanceMg, 4),
    maintainTablets1mg,
    maintainTablets25mg,
    firstDayTablets1mg,
    firstDayTablets25mg,
    use1mgBand,
    interpretation,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
