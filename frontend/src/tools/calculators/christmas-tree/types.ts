/**
 * Christmas Tree Calculator — Omni-style conical helix strands + cone baubles.
 * Estimates only; trees are not perfect cones.
 */

export const MODEL_NOTE =
  'Strand length uses a conical-helix path on a cone (Troy Henderson–style model). Baubles use the cone lateral surface area. Real trees vary—treat results as planning estimates.';

export const DISCLAIMER =
  'Decoration planning estimates only—not purchasing guarantees. Follow electrical and fire-safety guidance for lights and natural trees.';

export const GUIDANCE_NOTE =
  'Enter foliage height and bottom diameter, choose strand wrapping (rotations or spacing), and set bauble size/density. Results update as estimates for lights/ribbons and ornaments.';

export type LengthUnit = 'cm' | 'm' | 'in' | 'ft';

export type StrandMode = 'rotations' | 'spacing';

export type BaubleDensityPreset = 'sparse' | 'medium' | 'dense' | 'custom';

export const LENGTH_UNITS: readonly {
  value: LengthUnit;
  label: string;
  toMeters: number;
}[] = [
  { value: 'cm', label: 'cm', toMeters: 0.01 },
  { value: 'm', label: 'm', toMeters: 1 },
  { value: 'in', label: 'in', toMeters: 0.0254 },
  { value: 'ft', label: 'ft', toMeters: 0.3048 },
];

/** Illustrative baubles per m² of cone lateral surface. */
export const BAUBLE_DENSITY_PRESETS: readonly {
  value: BaubleDensityPreset;
  label: string;
  perM2: number | null;
}[] = [
  { value: 'sparse', label: 'Sparse', perM2: 8 },
  { value: 'medium', label: 'Medium', perM2: 18 },
  { value: 'dense', label: 'Dense', perM2: 32 },
  { value: 'custom', label: 'Custom count', perM2: null },
];

export interface ChristmasTreeInput {
  height: string;
  diameter: string;
  lengthUnit: LengthUnit;
  strandMode: StrandMode;
  rotations: string;
  strandSpacing: string;
  spacingUnit: LengthUnit;
  baubleDiameter: string;
  baubleDiameterUnit: LengthUnit;
  baubleDensity: BaubleDensityPreset;
  customBaubleCount: string;
}

export interface ChristmasTreeResult {
  heightM: number;
  diameterM: number;
  radiusM: number;
  heightFormatted: string;
  diameterFormatted: string;
  lateralAreaM2: number;
  lateralAreaFormatted: string;
  coneVolumeM3: number;
  coneVolumeFormatted: string;
  rotations: number;
  strandSpacingM: number;
  strandSpacingFormatted: string;
  strandLengthM: number;
  strandLengthFormatted: string;
  baubleDiameterM: number;
  baubleCount: number;
  baubleCoveragePercent: number;
  baubleDensityPerM2: number;
  baubleSummary: string;
  modelNote: string;
  disclaimer: string;
}

export type ChristmasTreeFieldErrors = {
  form?: string;
  height?: string;
  diameter?: string;
  rotations?: string;
  strandSpacing?: string;
  baubleDiameter?: string;
  customBaubleCount?: string;
};

/** Fixture: 1.8 m foliage, 1.0 m diameter, 12 rotations, medium baubles Ø6 cm. */
export function createEmptyInput(): ChristmasTreeInput {
  return {
    height: '180',
    diameter: '100',
    lengthUnit: 'cm',
    strandMode: 'rotations',
    rotations: '12',
    strandSpacing: '15',
    spacingUnit: 'cm',
    baubleDiameter: '6',
    baubleDiameterUnit: 'cm',
    baubleDensity: 'medium',
    customBaubleCount: '',
  };
}

export function createBlankInput(): ChristmasTreeInput {
  return {
    height: '',
    diameter: '',
    lengthUnit: 'cm',
    strandMode: 'rotations',
    rotations: '',
    strandSpacing: '',
    spacingUnit: 'cm',
    baubleDiameter: '',
    baubleDiameterUnit: 'cm',
    baubleDensity: 'medium',
    customBaubleCount: '',
  };
}
