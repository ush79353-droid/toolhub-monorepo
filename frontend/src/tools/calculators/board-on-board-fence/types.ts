/** Board-on-board privacy fence material counts. */

export type LengthUnit = 'm' | 'cm' | 'mm' | 'ft' | 'in';

export interface BoardOnBoardFenceInput {
  fenceLength: string;
  fenceLengthUnit: LengthUnit;
  postSpacing: string;
  postSpacingUnit: LengthUnit;
  fenceHeight: string;
  postLength: string;
  heightUnit: LengthUnit;
  railsPerSection: string;
  picketWidth: string;
  picketOverlap: string;
  picketUnit: LengthUnit;
}

export interface BoardOnBoardFenceResult {
  sections: number;
  posts: number;
  rails: number;
  pickets: number;
  recommendedOverlapM: number;
  postLengthTotalM: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BoardOnBoardFenceFieldErrors = {
  form?: string;
  fenceLength?: string;
  postSpacing?: string;
  fenceHeight?: string;
  postLength?: string;
  railsPerSection?: string;
  picketWidth?: string;
  picketOverlap?: string;
};

export function createDefaultInput(): BoardOnBoardFenceInput {
  return {
    fenceLength: '',
    fenceLengthUnit: 'm',
    postSpacing: '2.5',
    postSpacingUnit: 'm',
    fenceHeight: '',
    postLength: '',
    heightUnit: 'm',
    railsPerSection: '2',
    picketWidth: '',
    picketOverlap: '',
    picketUnit: 'cm',
  };
}

export function createEmptyInput(): BoardOnBoardFenceInput {
  return {
    ...createDefaultInput(),
    postSpacing: '',
    railsPerSection: '',
  };
}

export function inputsEqual(
  a: BoardOnBoardFenceInput,
  b: BoardOnBoardFenceInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
