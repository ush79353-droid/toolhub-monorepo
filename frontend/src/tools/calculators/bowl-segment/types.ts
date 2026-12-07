export interface BowlSegmentInput {
  segments: string;
  outerRadiusCm: string;
  outerFudgeCm: string;
  ringThicknessCm: string;
  innerRadiusCm: string;
  innerFudgeCm: string;
  showExtra: boolean;
}

export interface BowlSegmentResult {
  segments: number;
  alphaDeg: number;
  interiorAngleDeg: number;
  segmentThicknessCm: number;
  innerLengthCm: number;
  outerLengthCm: number;
  outerRadiusCm: number;
  innerRadiusCm: number;
  outerDiameterCm: number;
  innerDiameterCm: number;
  outerCircumferenceCm: number;
  innerCircumferenceCm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BowlSegmentFieldErrors = Partial<
  Record<keyof BowlSegmentInput | 'form', string>
>;

export function createDefaultInput(): BowlSegmentInput {
  return createEmptyInput();
}

export function createEmptyInput(): BowlSegmentInput {
  return {
    segments: '',
    outerRadiusCm: '',
    outerFudgeCm: '',
    ringThicknessCm: '',
    innerRadiusCm: '',
    innerFudgeCm: '',
    showExtra: false,
  };
}

export function inputsEqual(a: BowlSegmentInput, b: BowlSegmentInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
