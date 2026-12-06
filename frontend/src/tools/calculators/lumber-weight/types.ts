/** Omni lumber-weight air-dry chart (lb/ft³ × 16.018463 → kg/m³). */
export const LUMBER_WOOD_SPECIES = [
  { id: 'alder-red', label: 'Alder, red', densityKgM3: 448.5 },
  { id: 'oak-red', label: 'Oak, red', densityKgM3: 704.8 },
  { id: 'oak-white', label: 'Oak, white', densityKgM3: 752.9 },
  { id: 'pine-white', label: 'Pine, white', densityKgM3: 400.5 },
  { id: 'cedar-western-red', label: 'Cedar, western red', densityKgM3: 368.4 },
  { id: 'walnut-black', label: 'Walnut, black', densityKgM3: 608.7 },
  { id: 'douglas-fir', label: 'Douglas fir', densityKgM3: 512.6 },
  { id: 'custom', label: 'Custom density', densityKgM3: null },
] as const;

export type LumberWoodSpeciesId = (typeof LUMBER_WOOD_SPECIES)[number]['id'];

export interface LumberWeightInput {
  speciesId: LumberWoodSpeciesId;
  densityKgM3: string;
  lengthM: string;
  widthM: string;
  thicknessM: string;
  quantity: string;
}

export interface LumberWeightResult {
  densityKgM3: number;
  volumePerPieceM3: number;
  weightPerPieceKg: number;
  quantity: number;
  totalVolumeM3: number;
  totalWeightKg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type LumberWeightFieldErrors = Partial<
  Record<keyof LumberWeightInput | 'form', string>
>;

export function createDefaultInput(): LumberWeightInput {
  return {
    speciesId: 'alder-red',
    densityKgM3: '448.5',
    lengthM: '2',
    widthM: '0.2',
    thicknessM: '0.05',
    quantity: '1',
  };
}

export function createEmptyInput(): LumberWeightInput {
  return {
    ...createDefaultInput(),
    lengthM: '',
    widthM: '',
    thicknessM: '',
    quantity: '',
  };
}

export function inputsEqual(
  a: LumberWeightInput,
  b: LumberWeightInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
