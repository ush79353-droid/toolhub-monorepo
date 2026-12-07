export interface LitersPerMinuteInput {
  volumeL: string;
  timeMin: string;
  flowLpm: string;
  diameterMm: string;
  areaMm2: string;
  velocityMs: string;
  volumetricLpm: string;
}

export interface LitersPerMinuteResult {
  volumeL: number | null;
  timeMin: number | null;
  flowLpm: number | null;
  diameterMm: number | null;
  areaMm2: number | null;
  velocityMs: number | null;
  volumetricLpm: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type LitersPerMinuteFieldErrors = Partial<
  Record<keyof LitersPerMinuteInput | 'form', string>
>;

export function createDefaultInput(): LitersPerMinuteInput {
  return {
    volumeL: '',
    timeMin: '',
    flowLpm: '',
    diameterMm: '',
    areaMm2: '',
    velocityMs: '',
    volumetricLpm: '',
  };
}

export function createEmptyInput(): LitersPerMinuteInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: LitersPerMinuteInput,
  b: LitersPerMinuteInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
