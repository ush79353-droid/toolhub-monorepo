/**
 * Fret Calculator — equal-tempered fret placement from scale length.
 */

export type LengthUnit = 'in' | 'mm' | 'cm';

export const MM_PER_INCH = 25.4;
export const MM_PER_CM = 10;

export const DEFAULT_FRET_COUNT = 24;
export const MIN_FRET_COUNT = 1;
export const MAX_FRET_COUNT = 36;

export const SCALE_PRESETS: readonly {
  inches: number;
  label: string;
}[] = [
  { inches: 24, label: '24″' },
  { inches: 24.75, label: '24.75″' },
  { inches: 25, label: '25″' },
  { inches: 25.5, label: '25.5″' },
  { inches: 26, label: '26″' },
  { inches: 27, label: '27″' },
];

export const LENGTH_UNITS: readonly {
  id: LengthUnit;
  label: string;
  short: string;
}[] = [
  { id: 'in', label: 'Inches (in)', short: 'in' },
  { id: 'mm', label: 'Millimeters (mm)', short: 'mm' },
  { id: 'cm', label: 'Centimeters (cm)', short: 'cm' },
];

export const MODEL_NOTE =
  'Positions use equal temperament: Dn = L·(1 − 2^(−n/12)). Remaining length Rn = L / 2^(n/12). Spacing Sn = Dn − D(n−1).';

export const DISCLAIMER =
  'Educational luthiery aid. Real instruments add compensation, nut/bridge geometry, and setup offsets that this theoretical formula does not include.';

export const GUIDANCE_NOTE =
  'Enter scale length and pick a unit. All fret distances from the nut update live. Optional presets fill common guitar scales.';

export interface FretInput {
  scaleLength: string;
  unit: LengthUnit;
  fretCount: number;
}

export interface FretRow {
  fret: number;
  /** Distance from nut. */
  fromNut: number;
  fromNutLabel: string;
  /** Remaining vibrating length to bridge. */
  remaining: number;
  remainingLabel: string;
  /** Spacing from previous fret (or nut for fret 1). */
  spacing: number;
  spacingLabel: string;
}

export interface FretResult {
  scaleLength: number;
  scaleLengthMm: number;
  unit: LengthUnit;
  unitLabel: string;
  fretCount: number;
  frets: readonly FretRow[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type FretFieldErrors = {
  scaleLength?: string;
  fretCount?: string;
  form?: string;
};

export function createEmptyInput(): FretInput {
  return {
    scaleLength: '25.5',
    unit: 'in',
    fretCount: DEFAULT_FRET_COUNT,
  };
}

export function createBlankInput(): FretInput {
  return createEmptyInput();
}
