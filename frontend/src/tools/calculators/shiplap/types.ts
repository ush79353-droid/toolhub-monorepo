export type ShiplapSurface = 'flat' | 'openings';

export interface ShiplapInput {
  surface: ShiplapSurface;
  heightM: string;
  lengthM: string;
  areaM2: string;
  doorCount: string;
  doorWidthM: string;
  doorHeightM: string;
  windowCount: string;
  windowWidthM: string;
  windowHeightM: string;
  boardWidthCm: string;
  boardLengthCm: string;
  takeWaste: boolean;
  wastePercent: string;
  showCosts: boolean;
  pricePerBoard: string;
  installPricePerM2: string;
}

export interface ShiplapResult {
  projectAreaM2: number;
  boardAreaM2: number;
  boardsPerM2: number;
  boards: number;
  materialCost: number | null;
  installCost: number | null;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ShiplapFieldErrors = Partial<
  Record<keyof ShiplapInput | 'form', string>
>;

export function createDefaultInput(): ShiplapInput {
  return {
    surface: 'flat',
    heightM: '',
    lengthM: '',
    areaM2: '',
    doorCount: '0',
    doorWidthM: '',
    doorHeightM: '',
    windowCount: '0',
    windowWidthM: '',
    windowHeightM: '',
    boardWidthCm: '',
    boardLengthCm: '',
    takeWaste: false,
    wastePercent: '5',
    showCosts: false,
    pricePerBoard: '',
    installPricePerM2: '',
  };
}

export function createEmptyInput(): ShiplapInput {
  return createDefaultInput();
}

export function inputsEqual(a: ShiplapInput, b: ShiplapInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
