export type ColumnShape = 'round' | 'rectangular' | 'square';
export type SupplyMode = 'premix' | 'site_mix';

export type ColumnMixId =
  | '1:5:10'
  | '1:4:8'
  | '1:3:6'
  | '1:2:4'
  | '1:1.5:3';

export interface ConcreteColumnInput {
  shape: ColumnShape;
  diameterCm: string;
  rectWidthCm: string;
  rectDepthCm: string;
  squareSideCm: string;
  heightM: string;
  quantity: string;
  supplyMode: SupplyMode;
  densityKgM3: string;
  bagSizeKg: string;
  wastePct: string;
  mixId: ColumnMixId;
  pricePerBagPkr: string;
}

export interface ConcreteColumnResult {
  volumeM3: number;
  volumeWithWasteM3: number;
  weightKg: number | null;
  bagsNeeded: number | null;
  cementVolumeM3: number | null;
  sandVolumeM3: number | null;
  gravelVolumeM3: number | null;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ConcreteColumnFieldErrors = Partial<
  Record<keyof ConcreteColumnInput | 'form', string>
>;

export function createDefaultInput(): ConcreteColumnInput {
  return {
    shape: 'round',
    diameterCm: '',
    rectWidthCm: '',
    rectDepthCm: '',
    squareSideCm: '',
    heightM: '',
    quantity: '1',
    supplyMode: 'premix',
    densityKgM3: '2400',
    bagSizeKg: '25',
    wastePct: '5',
    mixId: '1:2:4',
    pricePerBagPkr: '',
  };
}

export function createEmptyInput(): ConcreteColumnInput {
  return {
    ...createDefaultInput(),
    quantity: '',
    densityKgM3: '',
    bagSizeKg: '',
    wastePct: '',
  };
}

export function inputsEqual(
  a: ConcreteColumnInput,
  b: ConcreteColumnInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
