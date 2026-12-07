export interface GallonsPerMinuteInput {
  volumeGal: string;
  timeSec: string;
  flowGpm: string;
}

export interface GallonsPerMinuteResult {
  volumeGal: number;
  timeSec: number;
  flowGpm: number;
  solvedField: 'volumeGal' | 'timeSec' | 'flowGpm';
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GallonsPerMinuteFieldErrors = Partial<
  Record<keyof GallonsPerMinuteInput | 'form', string>
>;

export function createDefaultInput(): GallonsPerMinuteInput {
  return { volumeGal: '', timeSec: '', flowGpm: '' };
}

export function createEmptyInput(): GallonsPerMinuteInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: GallonsPerMinuteInput,
  b: GallonsPerMinuteInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
