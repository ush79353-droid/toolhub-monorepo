export interface VinylFenceInput {
  fenceLengthM: string;
  fenceHeightM: string;
  panelLengthM: string;
  panelHeightCm: string;
  columnWidthCm: string;
}

export interface VinylFenceResult {
  spans: number;
  layers: number;
  columns: number;
  panels: number;
  tieBeams: number;
  spanLengthM: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type VinylFenceFieldErrors = Partial<
  Record<keyof VinylFenceInput | 'form', string>
>;

export function createDefaultInput(): VinylFenceInput {
  return {
    fenceLengthM: '10',
    fenceHeightM: '2',
    panelLengthM: '2',
    panelHeightCm: '50',
    columnWidthCm: '10',
  };
}

export function createEmptyInput(): VinylFenceInput {
  return {
    fenceLengthM: '',
    fenceHeightM: '',
    panelLengthM: '',
    panelHeightCm: '',
    columnWidthCm: '',
  };
}

export function inputsEqual(a: VinylFenceInput, b: VinylFenceInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
