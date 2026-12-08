export type PotShape = 'rectangular' | 'round' | 'flowerPot';

export interface PottingSoilInput {
  shape: PotShape;
  lengthCm: string;
  widthCm: string;
  depthCm: string;
  diameterCm: string;
  topDiameterCm: string;
  bottomDiameterCm: string;
  quantity: string;
}

export interface PottingSoilResult {
  volumeCm3: number;
  volumeL: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PottingSoilFieldErrors = Partial<
  Record<keyof PottingSoilInput | 'form', string>
>;

export function createDefaultInput(): PottingSoilInput {
  return {
    shape: 'rectangular',
    lengthCm: '40',
    widthCm: '20',
    depthCm: '15',
    diameterCm: '30',
    topDiameterCm: '20',
    bottomDiameterCm: '14',
    quantity: '1',
  };
}

export function createEmptyInput(): PottingSoilInput {
  return {
    shape: 'rectangular',
    lengthCm: '',
    widthCm: '',
    depthCm: '',
    diameterCm: '',
    topDiameterCm: '',
    bottomDiameterCm: '',
    quantity: '1',
  };
}
