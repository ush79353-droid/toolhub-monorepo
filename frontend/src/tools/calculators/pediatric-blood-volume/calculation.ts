/**
 * Pediatric TBV ≈ weight_kg × age-group factor (mL/kg).
 * Factors: Hazinski / Howie educational summaries used by Omni.
 * Published ranges preserved as notes where available.
 */

import type { AgeGroup } from './types';

export const AGE_GROUP_FACTORS: Record<
  AgeGroup,
  { mlPerKg: number; label: string; rangeNote: string }
> = {
  premature: {
    mlPerKg: 100,
    label: 'premature infant',
    rangeNote: 'Published range often cited ~89–105 mL/kg; calculator uses 100.',
  },
  infant_lt_3mo: {
    mlPerKg: 85,
    label: 'baby younger than 3 months',
    rangeNote: 'Published range often cited ~82–86 mL/kg; calculator uses 85.',
  },
  child_gt_3mo: {
    mlPerKg: 75,
    label: 'child (older than 3 months)',
    rangeNote: 'Published range often cited ~73–82 mL/kg; calculator uses 75.',
  },
  adolescent_male: {
    mlPerKg: 70,
    label: 'male adolescent',
    rangeNote: 'Adult-style male factor 70 mL/kg.',
  },
  adolescent_female: {
    mlPerKg: 65,
    label: 'female adolescent',
    rangeNote: 'Adult-style female factor 65 mL/kg.',
  },
};

export function lbToKg(lb: number): number {
  return lb * 0.45359237;
}

export function calculatePediatricBloodVolume(
  weightKg: number,
  ageGroup: AgeGroup,
): {
  volumeMl: number;
  weightKg: number;
  mlPerKg: number;
  ageGroupLabel: string;
  rangeNote: string;
  formulaNote: string;
  disclaimer: string;
} {
  const meta = AGE_GROUP_FACTORS[ageGroup];
  const volumeMl = weightKg * meta.mlPerKg;
  return {
    volumeMl: Math.round(volumeMl * 10) / 10,
    weightKg,
    mlPerKg: meta.mlPerKg,
    ageGroupLabel: meta.label,
    rangeNote: meta.rangeNote,
    formulaNote: `TBV (mL) = weight (kg) × ${meta.mlPerKg} mL/kg (${meta.label}).`,
    disclaimer:
      'Educational age-factor estimate (Hazinski / pediatric blood-volume teaching) — not a measured circulating volume or transfusion prescription.',
  };
}
