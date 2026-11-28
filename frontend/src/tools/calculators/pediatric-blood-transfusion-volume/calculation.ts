/**
 * Pediatric transfusion volume (Davies et al. style factor-of-3 equation).
 * volume_mL = weight_kg × ΔHb_g/dL × 3 / (product_Hct_fraction)
 * Product hematocrit is entered as percent (e.g. 60 → 0.60).
 */

export interface PediatricTransfusionNumericInput {
  weightKg: number;
  hbIncrementGdL: number;
  hematocritPercent: number;
}

export interface PediatricTransfusionNumericResult {
  volumeMl: number;
  weightKg: number;
  hbIncrement: number;
  hematocritFraction: number;
  formulaNote: string;
  disclaimer: string;
}

export function lbToKg(lb: number): number {
  return lb * 0.45359237;
}

export function calculatePediatricBloodTransfusionVolume(
  input: PediatricTransfusionNumericInput,
): PediatricTransfusionNumericResult {
  const { weightKg, hbIncrementGdL, hematocritPercent } = input;
  const hematocritFraction = hematocritPercent / 100;
  const volumeMl = (weightKg * hbIncrementGdL * 3) / hematocritFraction;
  return {
    volumeMl: Math.round(volumeMl * 10) / 10,
    weightKg,
    hbIncrement: hbIncrementGdL,
    hematocritFraction,
    formulaNote:
      'volume (mL) = weight (kg) × desired Hb rise (g/dL) × 3 ÷ (product Hct as fraction). Example product Hct 60% → 0.60.',
    disclaimer:
      'Educational estimate adapted from Davies et al. transfusion-volume teaching — not a transfusion order. Confirm product hematocrit, indication, and local protocol with a clinician.',
  };
}
