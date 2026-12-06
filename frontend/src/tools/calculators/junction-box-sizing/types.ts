/** Trade size keys; empty string = none/select. */
export type TradeSizeKey =
  | ''
  | '0.5'
  | '0.75'
  | '1'
  | '1.25'
  | '1.5'
  | '2'
  | '2.5'
  | '3'
  | '3.5'
  | '4'
  | '5'
  | '6';

export type AngleSide = 'left' | 'right' | 'top' | 'bottom';

export interface AngleRowInput {
  largest: TradeSizeKey;
  additional: TradeSizeKey[]; // up to 5
}

export interface AngleSideInput {
  enabled: boolean;
  rowCount: 1 | 2 | 3;
  rows: [AngleRowInput, AngleRowInput, AngleRowInput];
}

export interface JunctionBoxInput {
  straightHorizontal: TradeSizeKey;
  straightVertical: TradeSizeKey;
  left: AngleSideInput;
  right: AngleSideInput;
  top: AngleSideInput;
  bottom: AngleSideInput;
}

export interface JunctionBoxResult {
  minLengthIn: number;
  minHeightIn: number;
  minLengthMm: number;
  minHeightMm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type JunctionBoxFieldErrors = {
  form?: string;
};

function emptyRow(): AngleRowInput {
  return { largest: '', additional: ['', '', '', '', ''] };
}

function emptySide(): AngleSideInput {
  return {
    enabled: false,
    rowCount: 1,
    rows: [emptyRow(), emptyRow(), emptyRow()],
  };
}

export function createDefaultInput(): JunctionBoxInput {
  return {
    straightHorizontal: '',
    straightVertical: '',
    left: emptySide(),
    right: emptySide(),
    top: emptySide(),
    bottom: emptySide(),
  };
}

export function createEmptyInput(): JunctionBoxInput {
  return createDefaultInput();
}

export function inputsEqual(a: JunctionBoxInput, b: JunctionBoxInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
