export type LengthUnit = 'ft' | 'in';

export interface BoardFootInput {
  boardCount: string;
  thicknessIn: string;
  widthIn: string;
  length: string;
  lengthUnit: LengthUnit;
  pricePerBfPkr: string;
}

export interface BoardFootResult {
  boardCount: number;
  lengthIn: number;
  boardFeetPerBoard: number;
  totalBoardFeet: number;
  pricePerBfPkr: number | null;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BoardFootFieldErrors = Partial<
  Record<keyof BoardFootInput | 'form', string>
>;

export function createDefaultInput(): BoardFootInput {
  return {
    boardCount: '1',
    thicknessIn: '',
    widthIn: '',
    length: '',
    lengthUnit: 'ft',
    pricePerBfPkr: '',
  };
}

export function createEmptyInput(): BoardFootInput {
  return {
    boardCount: '',
    thicknessIn: '',
    widthIn: '',
    length: '',
    lengthUnit: 'ft',
    pricePerBfPkr: '',
  };
}

export function inputsEqual(a: BoardFootInput, b: BoardFootInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
