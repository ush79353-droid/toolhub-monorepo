/**
 * Film Calculator — format FPF, runtime ↔ length ↔ frames, roll ceilings.
 */

export type FilmFormatId =
  | '8mm'
  | 'super-8'
  | '16mm'
  | '35mm-4perf'
  | '35mm-3perf'
  | '35mm-2perf'
  | '65mm-5perf';

export type LengthUnit = 'ft' | 'm';

export type CalcMode = 'runtime' | 'length' | 'frames';

/** Centralized frames-per-foot table (article + engine share this). */
export const FILM_FORMATS: readonly {
  id: FilmFormatId;
  label: string;
  framesPerFoot: number;
  typicalUse: string;
  note?: string;
}[] = [
  {
    id: '8mm',
    label: '8mm',
    framesPerFoot: 80,
    typicalUse: 'Amateur / archival small-gauge',
  },
  {
    id: 'super-8',
    label: 'Super 8',
    framesPerFoot: 72,
    typicalUse: 'Home movies, indie small-gauge',
  },
  {
    id: '16mm',
    label: '16mm',
    framesPerFoot: 40,
    typicalUse: 'Documentary, indie, TV',
  },
  {
    id: '35mm-4perf',
    label: '35mm, 4-perf',
    framesPerFoot: 16,
    typicalUse: 'Standard cinema / Academy',
  },
  {
    id: '35mm-3perf',
    label: '35mm, 3-perf',
    framesPerFoot: 64 / 3, // ≈ 21.333…
    typicalUse: 'Widescreen economy 35mm',
    note: '≈ 21.33 frames/ft (64/3)',
  },
  {
    id: '35mm-2perf',
    label: '35mm, 2-perf',
    framesPerFoot: 32,
    typicalUse: 'Techniscope-style 2-perf',
  },
  {
    id: '65mm-5perf',
    label: '65mm, 5-perf',
    framesPerFoot: 12.8,
    typicalUse: 'Large-format / 70mm projection stock',
    note: 'Approximate 5-perf transport value',
  },
];

export const FPS_PRESETS = [
  12, 16, 18, 20, 23.976, 24, 25, 29.97, 30, 48, 50, 59.94, 60,
] as const;

export const MODE_OPTIONS: readonly { id: CalcMode; label: string }[] = [
  { id: 'runtime', label: 'Runtime → length' },
  { id: 'length', label: 'Length → runtime' },
  { id: 'frames', label: 'Frames → length & runtime' },
];

export const FT_TO_M = 0.3048;
export const M_TO_FT = 1 / 0.3048; // 3.280839895…

export const ROLL_1000_FT = 1000;
export const ROLL_400_FT = 400;

export const MODEL_NOTE =
  'L_ft = (FPS × T) / FPF; F = L_ft × FPF; T = F / FPS. Rolls use ⌈L_ft / capacity⌉. 1 ft = 0.3048 m; FPM = FPF × (1/0.3048).';

export const DISCLAIMER =
  'Frames-per-foot values are standard production approximations. Verify camera transport specs for specialist formats. Budget extra stock for tests, loads, and waste.';

export const GUIDANCE_NOTE =
  'Pick format and FPS, then enter runtime, film length, or frame count. Results include feet/meters, HH:MM:SS runtime, and ceilinged 400 ft / 1000 ft roll counts.';

export interface FilmInput {
  mode: CalcMode;
  formatId: FilmFormatId;
  fps: string;
  length: string;
  lengthUnit: LengthUnit;
  frames: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export interface FilmResult {
  formatId: FilmFormatId;
  formatLabel: string;
  framesPerFoot: number;
  framesPerMeter: number;
  fps: number;
  totalSeconds: number;
  frames: number;
  lengthFt: number;
  lengthM: number;
  rolls1000: number;
  rolls400: number;
  purchased1000Ft: number;
  purchased400Ft: number;
  remaining1000Ft: number;
  remaining400Ft: number;
  runtimeLabel: string;
  summaryText: string;
  explanation: string;
}

export interface FilmFieldErrors {
  form?: string;
  fps?: string;
  length?: string;
  frames?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  lengthUnit?: string;
}

export function createDefaultInput(): FilmInput {
  return {
    mode: 'runtime',
    formatId: '35mm-4perf',
    fps: '24',
    length: '1000',
    lengthUnit: 'ft',
    frames: '16000',
    hours: '0',
    minutes: '11',
    seconds: '6.6667',
  };
}

export function createEmptyInput(): FilmInput {
  return createDefaultInput();
}

export function createBlankInput(): FilmInput {
  return {
    mode: 'runtime',
    formatId: '35mm-4perf',
    fps: '',
    length: '',
    lengthUnit: 'ft',
    frames: '',
    hours: '',
    minutes: '',
    seconds: '',
  };
}
