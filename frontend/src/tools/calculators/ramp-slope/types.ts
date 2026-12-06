export type RampApplication =
  | 'ada-1-12'
  | 'ada-1-15'
  | 'ada-1-20'
  | 'custom';

export type RampType = 'straight' | 'dogleg' | 'switchback';

export interface RampSlopeInput {
  application: RampApplication;
  rampType: RampType;
  riseCm: string;
  /** Denominator n in 1:n for custom (or mirrored from preset). */
  ratioN: string;
}

export interface RampRunDetail {
  riseM: number;
  runM: number;
  lengthM: number;
}

export interface RampSlopeResult {
  ratioLabel: string;
  angleDeg: number;
  gradePercent: number;
  runM: number;
  rampLengthM: number;
  runs: RampRunDetail[];
  landingNote: string | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RampSlopeFieldErrors = Partial<
  Record<keyof RampSlopeInput | 'form', string>
>;

export const APPLICATION_OPTIONS: {
  key: RampApplication;
  label: string;
  ratioN: number | null;
}[] = [
  {
    key: 'ada-1-12',
    label: 'ADA max (unassisted) 1:12 (~4.76° / 8.33%)',
    ratioN: 12,
  },
  {
    key: 'ada-1-15',
    label: 'Gentler 1:15 (~3.81° / 6.67%)',
    ratioN: 15,
  },
  {
    key: 'ada-1-20',
    label: 'Gentle 1:20 (~2.86° / 5%)',
    ratioN: 20,
  },
  { key: 'custom', label: 'Custom rise-to-run 1:n', ratioN: null },
];

export function createDefaultInput(): RampSlopeInput {
  return {
    application: 'ada-1-12',
    rampType: 'straight',
    riseCm: '',
    ratioN: '12',
  };
}

export function createEmptyInput(): RampSlopeInput {
  return {
    application: 'ada-1-12',
    rampType: 'straight',
    riseCm: '',
    ratioN: '',
  };
}

export function inputsEqual(a: RampSlopeInput, b: RampSlopeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
