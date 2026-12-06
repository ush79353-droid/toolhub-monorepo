export type AreaMode = 'single' | 'several';

export interface PaverInput {
  mode: AreaMode;
  widthM: string;
  lengthM: string;
  rectangleCount: string;
  showBrickSize: boolean;
  paverWidthMm: string;
  paverLengthMm: string;
  paversPerM2: string;
  showCosts: boolean;
  pricePerPaver: string;
  installPricePerM2: string;
}

export interface PaverResult {
  projectAreaM2: number;
  paversPerM2: number;
  paverCount: number;
  materialCost: number | null;
  installCost: number | null;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type PaverFieldErrors = Partial<Record<keyof PaverInput | 'form', string>>;

export function createDefaultInput(): PaverInput {
  return {
    mode: 'single',
    widthM: '',
    lengthM: '',
    rectangleCount: '2',
    showBrickSize: false,
    paverWidthMm: '100',
    paverLengthMm: '200',
    paversPerM2: '50',
    showCosts: false,
    pricePerPaver: '',
    installPricePerM2: '',
  };
}

export function createEmptyInput(): PaverInput {
  return {
    ...createDefaultInput(),
    rectangleCount: '',
    paverWidthMm: '',
    paverLengthMm: '',
    paversPerM2: '',
  };
}

export function inputsEqual(a: PaverInput, b: PaverInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
