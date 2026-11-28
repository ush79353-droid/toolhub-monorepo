/** Glucose Infusion Rate (GIR) — mg/kg/min. */

export type GirMode = 'single' | 'mix';

export interface DextroseStream {
  concentrationPercentRaw: string;
  rateMlHrRaw: string;
}

export interface GirInput {
  weightKgRaw: string;
  mode: GirMode;
  streams: [DextroseStream, DextroseStream, DextroseStream];
}

export interface GirResult {
  girMgPerKgPerMin: number;
  streamsUsed: number;
  disclaimer: string;
  sourceNote: string;
}

export type GirFieldErrors = {
  weightKgRaw?: string;
  stream0Conc?: string;
  stream0Rate?: string;
  stream1Conc?: string;
  stream1Rate?: string;
  stream2Conc?: string;
  stream2Rate?: string;
};

export function emptyStream(): DextroseStream {
  return { concentrationPercentRaw: '', rateMlHrRaw: '' };
}

export function createDefaultInput(): GirInput {
  return {
    weightKgRaw: '',
    mode: 'single',
    streams: [emptyStream(), emptyStream(), emptyStream()],
  };
}

export function createEmptyInput(): GirInput {
  return createDefaultInput();
}

export function inputsEqual(a: GirInput, b: GirInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
