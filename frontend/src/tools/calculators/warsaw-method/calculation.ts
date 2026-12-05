/**
 * Warsaw Method (Pańkowska / Warsaw School) fat-protein insulin estimate.
 *
 * Fat kcal = fat(g) × 9
 * Protein kcal = protein(g) × 4
 * Total kcal = fat + protein
 * Carb equivalent (g) = total kcal / 10
 * FPU = total kcal / 100
 * Insulin (U) = carb equivalent / IC  (IC = g carb per unit)
 *
 * Extended bolus duration lookup (sourced table; integer FPU bands only):
 * 1 → over 3 h; 2 → over 4 h; 3 → over 5 h; 4 → over 8 h
 * Fractional FPU uses ceil into that table when ≤4; >4 or 0 → no extrapolated label.
 *
 * Sources: Pańkowska et al.; Omni Warsaw Method; educational estimate only.
 */

export const EXTENDED_BOLUS_HOURS: Readonly<Record<number, number>> = {
  1: 3,
  2: 4,
  3: 5,
  4: 8,
};

export function calculateWarsawMethod(input: {
  fatGrams: number;
  proteinGrams: number;
  icRatio: number;
}): {
  fatCalories: number;
  proteinCalories: number;
  totalCalories: number;
  carbEquivalentGrams: number;
  fpu: number;
  insulinUnits: number;
  extendedBolusLabel: string | null;
} {
  const fatCalories = input.fatGrams * 9;
  const proteinCalories = input.proteinGrams * 4;
  const totalCalories = fatCalories + proteinCalories;
  const carbEquivalentGrams = totalCalories / 10;
  const fpu = totalCalories / 100;
  const insulinUnits = carbEquivalentGrams / input.icRatio;

  let extendedBolusLabel: string | null = null;
  if (fpu > 0 && fpu <= 4) {
    const band = Math.ceil(fpu);
    const hours = EXTENDED_BOLUS_HOURS[band];
    if (hours != null) {
      extendedBolusLabel = `Over ${hours} hours`;
    }
  }

  return {
    fatCalories,
    proteinCalories,
    totalCalories,
    carbEquivalentGrams,
    fpu,
    insulinUnits,
    extendedBolusLabel,
  };
}
