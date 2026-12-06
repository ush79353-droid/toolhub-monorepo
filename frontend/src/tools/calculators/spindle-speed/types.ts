import type { SpindleSpeedResult } from './calculation';

export type { SpindleSpeedResult };

export interface SpindleSpeedInput {
  diameterMm: string;
  cuttingSpeedMPerMin: string;
  teeth: string;
  feedPerToothMm: string;
  spindleRpm: string;
  feedRateMPerMin: string;
}

export type SpindleSpeedFieldErrors = Partial<
  Record<keyof SpindleSpeedInput | 'form', string>
>;

export function createDefaultInput(): SpindleSpeedInput {
  return {
    diameterMm: '',
    cuttingSpeedMPerMin: '',
    teeth: '',
    feedPerToothMm: '',
    spindleRpm: '',
    feedRateMPerMin: '',
  };
}

export function createEmptyInput(): SpindleSpeedInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: SpindleSpeedInput,
  b: SpindleSpeedInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
