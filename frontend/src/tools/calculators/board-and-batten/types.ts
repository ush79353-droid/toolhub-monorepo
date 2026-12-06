/** Board-and-batten siding material estimate. */

export type LengthUnit = 'm' | 'cm' | 'mm' | 'ft' | 'in';

export interface BoardAndBattenInput {
  wallWidth: string;
  wallHeight: string;
  wallUnit: LengthUnit;
  boardWidth: string;
  boardSpacing: string;
  boardUnit: LengthUnit;
  includeOpenings: boolean;
  doors: string;
  doorWidth: string;
  doorHeight: string;
  windows: string;
  windowWidth: string;
  windowHeight: string;
  openingUnit: LengthUnit;
  furringOc: string;
  furringOcUnit: LengthUnit;
  trimCount: string;
}

export interface BoardAndBattenResult {
  wallAreaM2: number;
  openingAreaM2: number;
  netAreaM2: number;
  boards: number;
  battens: number;
  furringRows: number;
  trimCount: number;
  boardMaterialM: number;
  battenMaterialM: number;
  furringMaterialM: number;
  trimMaterialM: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BoardAndBattenFieldErrors = {
  form?: string;
  wallWidth?: string;
  wallHeight?: string;
  boardWidth?: string;
  boardSpacing?: string;
  doors?: string;
  windows?: string;
  doorWidth?: string;
  doorHeight?: string;
  windowWidth?: string;
  windowHeight?: string;
  furringOc?: string;
  trimCount?: string;
};

export function createDefaultInput(): BoardAndBattenInput {
  return {
    wallWidth: '',
    wallHeight: '',
    wallUnit: 'm',
    boardWidth: '',
    boardSpacing: '',
    boardUnit: 'cm',
    includeOpenings: false,
    doors: '0',
    doorWidth: '90',
    doorHeight: '210',
    windows: '0',
    windowWidth: '120',
    windowHeight: '120',
    openingUnit: 'cm',
    furringOc: '60',
    furringOcUnit: 'cm',
    trimCount: '2',
  };
}

export function createEmptyInput(): BoardAndBattenInput {
  return {
    ...createDefaultInput(),
    doors: '',
    windows: '',
    trimCount: '',
    furringOc: '',
  };
}

export function inputsEqual(
  a: BoardAndBattenInput,
  b: BoardAndBattenInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
