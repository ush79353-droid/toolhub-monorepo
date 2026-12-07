export interface BoltCircleInput {
  holeCount: string;
  firstAngleDeg: string;
  offsetXMm: string;
  offsetYMm: string;
  radiusMm: string;
}

export interface BoltHoleCoord {
  index: number;
  angleDeg: number;
  xMm: number;
  yMm: number;
}

export interface BoltCircleResult {
  holes: BoltHoleCoord[];
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BoltCircleFieldErrors = Partial<
  Record<keyof BoltCircleInput | 'form', string>
>;

export function createDefaultInput(): BoltCircleInput {
  return createEmptyInput();
}

export function createEmptyInput(): BoltCircleInput {
  return {
    holeCount: '',
    firstAngleDeg: '',
    offsetXMm: '',
    offsetYMm: '',
    radiusMm: '',
  };
}

export function inputsEqual(a: BoltCircleInput, b: BoltCircleInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
