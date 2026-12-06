export interface LumberInput {
  lengthM: string;
  widthM: string;
  thicknessM: string;
  quantity: string;
  showPrice: boolean;
  pricePerPiece: string;
}

export interface LumberResult {
  volumePerPieceM3: number;
  totalVolumeM3: number;
  totalLengthM: number;
  quantity: number;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type LumberFieldErrors = Partial<
  Record<keyof LumberInput | 'form', string>
>;

export function createDefaultInput(): LumberInput {
  return {
    lengthM: '2',
    widthM: '0.3',
    thicknessM: '0.05',
    quantity: '10',
    showPrice: false,
    pricePerPiece: '',
  };
}

export function createEmptyInput(): LumberInput {
  return {
    lengthM: '',
    widthM: '',
    thicknessM: '',
    quantity: '',
    showPrice: false,
    pricePerPiece: '',
  };
}

export function inputsEqual(a: LumberInput, b: LumberInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
