export interface GroutInput {
  lengthM: string;
  widthM: string;
  tileLengthCm: string;
  tileWidthCm: string;
  gapWidthMm: string;
  gapDepthMm: string;
  showMaterial: boolean;
  densityKgM3: string;
  dryMaterialPct: string;
  weightPerBagKg: string;
}

export interface GroutResult {
  areaM2: number;
  tileAreaCm2: number;
  ratioR: number;
  groutAreaM2: number;
  volumeCm3: number;
  densityKgM3: number;
  dryMaterialPct: number;
  wetWeightKg: number;
  dryWeightKg: number;
  weightPerBagKg: number;
  bagsNeeded: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GroutFieldErrors = Partial<
  Record<keyof GroutInput | 'form', string>
>;

export function createDefaultInput(): GroutInput {
  return {
    lengthM: '',
    widthM: '',
    tileLengthCm: '',
    tileWidthCm: '',
    gapWidthMm: '',
    gapDepthMm: '',
    showMaterial: false,
    densityKgM3: '1600',
    dryMaterialPct: '50',
    weightPerBagKg: '1',
  };
}

export function createEmptyInput(): GroutInput {
  return {
    lengthM: '',
    widthM: '',
    tileLengthCm: '',
    tileWidthCm: '',
    gapWidthMm: '',
    gapDepthMm: '',
    showMaterial: false,
    densityKgM3: '',
    dryMaterialPct: '',
    weightPerBagKg: '',
  };
}

export function inputsEqual(a: GroutInput, b: GroutInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
