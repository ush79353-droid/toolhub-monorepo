export interface VinylFenceCostInput {
  fenceLengthM: string;
  fenceHeightM: string;
  panelLengthM: string;
  panelHeightCm: string;
  columnWidthCm: string;
  priceColumnPkr: string;
  pricePanelPkr: string;
  priceTieBeamPkr: string;
}

export interface VinylFenceCostResult {
  spans: number;
  layers: number;
  columns: number;
  panels: number;
  tieBeams: number;
  costColumns: number;
  costPanels: number;
  costTieBeams: number;
  totalCost: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type VinylFenceCostFieldErrors = Partial<
  Record<keyof VinylFenceCostInput | 'form', string>
>;

export function createDefaultInput(): VinylFenceCostInput {
  return {
    fenceLengthM: '10',
    fenceHeightM: '2',
    panelLengthM: '2',
    panelHeightCm: '50',
    columnWidthCm: '10',
    priceColumnPkr: '2500',
    pricePanelPkr: '1800',
    priceTieBeamPkr: '1200',
  };
}

export function createEmptyInput(): VinylFenceCostInput {
  return {
    fenceLengthM: '',
    fenceHeightM: '',
    panelLengthM: '',
    panelHeightCm: '',
    columnWidthCm: '',
    priceColumnPkr: '',
    pricePanelPkr: '',
    priceTieBeamPkr: '',
  };
}

export function inputsEqual(
  a: VinylFenceCostInput,
  b: VinylFenceCostInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
