export type RoofAccess = 'yes' | 'no';

export interface MetalRoofCostInput {
  access: RoofAccess;
  lengthM: string;
  widthM: string;
  pitchMultiplier: string;
  panelLengthCm: string;
  panelWidthCm: string;
  wastePct: string;
  costPerPanelPkr: string;
}

export interface MetalRoofCostResult {
  roofAreaM2: number;
  panelAreaCm2: number;
  panelAreaM2: number;
  panelsNeeded: number;
  wastePct: number;
  costPerPanelPkr: number | null;
  totalExpensePkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type MetalRoofCostFieldErrors = Partial<
  Record<keyof MetalRoofCostInput | 'form', string>
>;

export function createDefaultInput(): MetalRoofCostInput {
  return {
    access: 'yes',
    lengthM: '',
    widthM: '',
    pitchMultiplier: '1',
    panelLengthCm: '',
    panelWidthCm: '',
    wastePct: '10',
    costPerPanelPkr: '',
  };
}

export function createEmptyInput(): MetalRoofCostInput {
  return {
    access: 'yes',
    lengthM: '',
    widthM: '',
    pitchMultiplier: '',
    panelLengthCm: '',
    panelWidthCm: '',
    wastePct: '',
    costPerPanelPkr: '',
  };
}

export function inputsEqual(
  a: MetalRoofCostInput,
  b: MetalRoofCostInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
