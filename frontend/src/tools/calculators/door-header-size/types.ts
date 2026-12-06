export type HeaderGoal = 'max-span' | 'recommended-size';

export type HeaderSizeKey = '4x4' | '4x6' | '4x8' | '4x10' | '4x12';

export type LengthUnit = 'm' | 'ft' | 'in';

export interface DoorHeaderInput {
  goal: HeaderGoal;
  headerSize: HeaderSizeKey;
  roughOpening: string;
  roughOpeningUnit: LengthUnit;
  spanUnit: LengthUnit;
}

export interface DoorHeaderResult {
  maxSpanIn: number;
  maxSpanDisplay: number;
  spanUnit: LengthUnit;
  recommendedSize: HeaderSizeKey | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DoorHeaderFieldErrors = {
  form?: string;
  roughOpening?: string;
};

export function createDefaultInput(): DoorHeaderInput {
  return {
    goal: 'max-span',
    headerSize: '4x4',
    roughOpening: '',
    roughOpeningUnit: 'in',
    spanUnit: 'm',
  };
}

export function createEmptyInput(): DoorHeaderInput {
  return createDefaultInput();
}

export function inputsEqual(a: DoorHeaderInput, b: DoorHeaderInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
