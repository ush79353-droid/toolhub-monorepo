export type MeasureSystem = 'metric' | 'imperial';

export type InsulationMaterialId = string;

export interface InsulationInput {
  system: MeasureSystem;
  layer1Material: InsulationMaterialId;
  layer1Thickness: string;
  layer2Material: InsulationMaterialId;
  layer2Thickness: string;
}

export interface InsulationResult {
  totalThicknessCm: number;
  totalThicknessIn: number;
  totalRUs: number;
  totalRsi: number;
  displayThickness: number;
  displayR: number;
  thicknessUnit: string;
  rLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type InsulationFieldErrors = Partial<
  Record<keyof InsulationInput | 'form', string>
>;

export function createDefaultInput(): InsulationInput {
  return {
    system: 'metric',
    layer1Material: 'brick-90-pcf',
    layer1Thickness: '',
    layer2Material: '',
    layer2Thickness: '',
  };
}

export function createEmptyInput(): InsulationInput {
  return {
    system: 'metric',
    layer1Material: '',
    layer1Thickness: '',
    layer2Material: '',
    layer2Thickness: '',
  };
}

export function inputsEqual(a: InsulationInput, b: InsulationInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
