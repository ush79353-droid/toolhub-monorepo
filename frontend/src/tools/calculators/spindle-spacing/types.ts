export type SpindleApplication = 'deck' | 'stairs';
export type SpindleSpacingOption = 'evenly' | 'centered' | 'both';

export interface SpindleSpacingInput {
  application: SpindleApplication;
  spacingOption: SpindleSpacingOption;
  insideDistanceM: string;
  spindleWidthCm: string;
  maxSpacingCm: string;
}

export interface SpindleSpacingResult {
  spindleCount: number;
  unitLengthCm: number;
  evenSpacingCm: number | null;
  centeredEndSpacingCm: number | null;
  centeredGapCm: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SpindleSpacingFieldErrors = Partial<
  Record<keyof SpindleSpacingInput | 'form', string>
>;

export function createDefaultInput(): SpindleSpacingInput {
  return {
    application: 'deck',
    spacingOption: 'evenly',
    insideDistanceM: '',
    spindleWidthCm: '',
    maxSpacingCm: '10',
  };
}

export function createEmptyInput(): SpindleSpacingInput {
  return {
    ...createDefaultInput(),
    maxSpacingCm: '',
  };
}

export function inputsEqual(
  a: SpindleSpacingInput,
  b: SpindleSpacingInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
