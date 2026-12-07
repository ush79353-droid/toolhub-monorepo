/**
 * Reference design values (psi) from NDS Supplement Table 4A via Omni Wood Beam Span.
 * Subset sufficient for calculator defaults; educational only.
 * Source: https://www.omnicalculator.com/construction/wood-beam-span
 * (American Wood Council NDS 2018 Supplement)
 */

export type WoodSpecies =
  | 'douglas_fir_larch'
  | 'hem_fir'
  | 'southern_pine'
  | 'spruce_pine_fir';

export type LumberGrade =
  | 'select_structural'
  | 'no_1'
  | 'no_2'
  | 'no_3';

export type BeamSize =
  | '2x4'
  | '2x6'
  | '2x8'
  | '2x10'
  | '2x12'
  | '4x6'
  | '4x8'
  | '4x10';

/** Nominal → actual (in) using Omni’s −0.5″ rule. */
export const BEAM_SIZES: Record<
  BeamSize,
  { label: string; bIn: number; dIn: number }
> = {
  '2x4': { label: '2″ × 4″', bIn: 1.5, dIn: 3.5 },
  '2x6': { label: '2″ × 6″', bIn: 1.5, dIn: 5.5 },
  '2x8': { label: '2″ × 8″', bIn: 1.5, dIn: 7.5 },
  '2x10': { label: '2″ × 10″', bIn: 1.5, dIn: 9.5 },
  '2x12': { label: '2″ × 12″', bIn: 1.5, dIn: 11.5 },
  '4x6': { label: '4″ × 6″', bIn: 3.5, dIn: 5.5 },
  '4x8': { label: '4″ × 8″', bIn: 3.5, dIn: 7.5 },
  '4x10': { label: '4″ × 10″', bIn: 3.5, dIn: 9.5 },
};

export const SPECIES_OPTIONS: readonly {
  value: WoodSpecies;
  label: string;
}[] = [
  { value: 'douglas_fir_larch', label: 'Douglas Fir-Larch' },
  { value: 'hem_fir', label: 'Hem-Fir' },
  { value: 'southern_pine', label: 'Southern Pine' },
  { value: 'spruce_pine_fir', label: 'Spruce-Pine-Fir' },
];

export const GRADE_OPTIONS: readonly {
  value: LumberGrade;
  label: string;
}[] = [
  { value: 'select_structural', label: 'Select Structural' },
  { value: 'no_1', label: 'No. 1' },
  { value: 'no_2', label: 'No. 2' },
  { value: 'no_3', label: 'No. 3' },
];

export interface DesignValuesPsi {
  Fb: number;
  Fv: number;
  E: number;
  Emin: number;
}

const TABLE: Record<WoodSpecies, Record<LumberGrade, DesignValuesPsi>> = {
  douglas_fir_larch: {
    select_structural: { Fb: 1500, Fv: 180, E: 1.9e6, Emin: 0.69e6 },
    no_1: { Fb: 1000, Fv: 180, E: 1.7e6, Emin: 0.62e6 },
    no_2: { Fb: 900, Fv: 180, E: 1.6e6, Emin: 0.58e6 },
    no_3: { Fb: 525, Fv: 180, E: 1.4e6, Emin: 0.51e6 },
  },
  hem_fir: {
    select_structural: { Fb: 1400, Fv: 150, E: 1.6e6, Emin: 0.58e6 },
    no_1: { Fb: 975, Fv: 150, E: 1.5e6, Emin: 0.55e6 },
    no_2: { Fb: 850, Fv: 150, E: 1.5e6, Emin: 0.55e6 },
    no_3: { Fb: 500, Fv: 150, E: 1.3e6, Emin: 0.47e6 },
  },
  southern_pine: {
    select_structural: { Fb: 2850, Fv: 175, E: 1.8e6, Emin: 0.66e6 },
    no_1: { Fb: 1850, Fv: 175, E: 1.6e6, Emin: 0.58e6 },
    no_2: { Fb: 1500, Fv: 175, E: 1.4e6, Emin: 0.51e6 },
    no_3: { Fb: 850, Fv: 175, E: 1.3e6, Emin: 0.47e6 },
  },
  spruce_pine_fir: {
    select_structural: { Fb: 1250, Fv: 135, E: 1.5e6, Emin: 0.55e6 },
    no_1: { Fb: 875, Fv: 135, E: 1.4e6, Emin: 0.51e6 },
    no_2: { Fb: 875, Fv: 135, E: 1.4e6, Emin: 0.51e6 },
    no_3: { Fb: 500, Fv: 135, E: 1.2e6, Emin: 0.44e6 },
  },
};

export function getDesignValues(
  species: WoodSpecies,
  grade: LumberGrade,
): DesignValuesPsi {
  return TABLE[species][grade];
}

export const PSI_TO_MPA = 0.00689475729;
export const MPA_TO_PSI = 1 / PSI_TO_MPA;
