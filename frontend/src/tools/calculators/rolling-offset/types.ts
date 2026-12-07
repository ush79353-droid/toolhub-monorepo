export type FittingBendId = '22.5' | '45' | '60' | '90' | 'custom';

export const FITTING_BEND_DEG: Record<Exclude<FittingBendId, 'custom'>, number> =
  {
    '22.5': 22.5,
    '45': 45,
    '60': 60,
    '90': 90,
  };

export interface RollingOffsetInput {
  rollCm: string;
  setCm: string;
  fitting: FittingBendId;
  customAngleDeg: string;
}

export interface RollingOffsetResult {
  trueOffsetCm: number;
  travelCm: number;
  runCm: number;
  bendDeg: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RollingOffsetFieldErrors = Partial<
  Record<keyof RollingOffsetInput | 'form', string>
>;

export function createDefaultInput(): RollingOffsetInput {
  return {
    rollCm: '',
    setCm: '',
    fitting: '45',
    customAngleDeg: '',
  };
}

export function createEmptyInput(): RollingOffsetInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: RollingOffsetInput,
  b: RollingOffsetInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
