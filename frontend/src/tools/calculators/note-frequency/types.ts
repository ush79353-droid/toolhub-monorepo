/**
 * Note Frequency Calculator — equal temperament Hz + wavelength.
 */

export type NoteId =
  | 'C'
  | 'C#'
  | 'Db'
  | 'D'
  | 'D#'
  | 'Eb'
  | 'E'
  | 'F'
  | 'F#'
  | 'Gb'
  | 'G'
  | 'G#'
  | 'Ab'
  | 'A'
  | 'A#'
  | 'Bb'
  | 'B';

export type WavelengthUnit = 'm' | 'cm' | 'mm' | 'ft' | 'in';

export const A4_HZ = 440;
export const A4_MIDI = 69;
export const SPEED_OF_SOUND_M_S = 343;

export const NOTES: readonly {
  id: NoteId;
  label: string;
  pitchClass: number;
  chartLabel: string;
}[] = [
  { id: 'C', label: 'C', pitchClass: 0, chartLabel: 'C' },
  { id: 'C#', label: 'C♯', pitchClass: 1, chartLabel: 'C♯' },
  { id: 'Db', label: 'D♭', pitchClass: 1, chartLabel: 'D♭' },
  { id: 'D', label: 'D', pitchClass: 2, chartLabel: 'D' },
  { id: 'D#', label: 'D♯', pitchClass: 3, chartLabel: 'D♯' },
  { id: 'Eb', label: 'E♭', pitchClass: 3, chartLabel: 'E♭' },
  { id: 'E', label: 'E', pitchClass: 4, chartLabel: 'E' },
  { id: 'F', label: 'F', pitchClass: 5, chartLabel: 'F' },
  { id: 'F#', label: 'F♯', pitchClass: 6, chartLabel: 'F♯' },
  { id: 'Gb', label: 'G♭', pitchClass: 6, chartLabel: 'G♭' },
  { id: 'G', label: 'G', pitchClass: 7, chartLabel: 'G' },
  { id: 'G#', label: 'G♯', pitchClass: 8, chartLabel: 'G♯' },
  { id: 'Ab', label: 'A♭', pitchClass: 8, chartLabel: 'A♭' },
  { id: 'A', label: 'A', pitchClass: 9, chartLabel: 'A' },
  { id: 'A#', label: 'A♯', pitchClass: 10, chartLabel: 'A♯' },
  { id: 'Bb', label: 'B♭', pitchClass: 10, chartLabel: 'B♭' },
  { id: 'B', label: 'B', pitchClass: 11, chartLabel: 'B' },
];

/** Twelve chromatic rows for the frequency chart (sharps preferred). */
export const CHART_NOTES: readonly {
  id: NoteId;
  label: string;
  pitchClass: number;
}[] = [
  { id: 'C', label: 'C', pitchClass: 0 },
  { id: 'C#', label: 'C♯', pitchClass: 1 },
  { id: 'D', label: 'D', pitchClass: 2 },
  { id: 'D#', label: 'D♯', pitchClass: 3 },
  { id: 'E', label: 'E', pitchClass: 4 },
  { id: 'F', label: 'F', pitchClass: 5 },
  { id: 'F#', label: 'F♯', pitchClass: 6 },
  { id: 'G', label: 'G', pitchClass: 7 },
  { id: 'G#', label: 'G♯', pitchClass: 8 },
  { id: 'A', label: 'A', pitchClass: 9 },
  { id: 'A#', label: 'A♯', pitchClass: 10 },
  { id: 'B', label: 'B', pitchClass: 11 },
];

export const OCTAVES = [0, 1, 2, 3, 4, 5, 6, 7, 8] as const;
export type OctaveOption = (typeof OCTAVES)[number];

export const PRECISION_OPTIONS = [0, 1, 2, 3, 4, 5, 6] as const;
export type PrecisionOption = (typeof PRECISION_OPTIONS)[number];

export const WAVELENGTH_UNITS: readonly {
  id: WavelengthUnit;
  label: string;
  short: string;
}[] = [
  { id: 'm', label: 'Meters (m)', short: 'm' },
  { id: 'cm', label: 'Centimeters (cm)', short: 'cm' },
  { id: 'mm', label: 'Millimeters (mm)', short: 'mm' },
  { id: 'ft', label: 'Feet (ft)', short: 'ft' },
  { id: 'in', label: 'Inches (in)', short: 'in' },
];

export const MODEL_NOTE =
  'f = 440 × 2^((n − 69) / 12) with MIDI note n; λ = 343 / f (m) using ~20 °C speed of sound.';

export const DISCLAIMER =
  'Educational equal-temperament reference at A4 = 440 Hz. Real instruments, tuning systems, and room temperature alter audible pitch and wavelength.';

export const GUIDANCE_NOTE =
  'Pick a note and octave, set decimal precision, then read frequency (Hz) and wavelength. Change the wavelength unit as needed.';

export interface NoteFrequencyInput {
  note: NoteId;
  octave: OctaveOption;
  precision: PrecisionOption;
  wavelengthUnit: WavelengthUnit;
}

export interface NoteFrequencyResult {
  noteId: NoteId;
  noteLabel: string;
  octave: number;
  scientificName: string;
  pitchClass: number;
  midi: number;
  frequencyHz: number;
  frequencyLabel: string;
  wavelengthM: number;
  wavelengthDisplay: number;
  wavelengthLabel: string;
  wavelengthUnit: WavelengthUnit;
  speedOfSoundMs: number;
  precision: PrecisionOption;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type NoteFrequencyFieldErrors = {
  note?: string;
  octave?: string;
  precision?: string;
  wavelengthUnit?: string;
  form?: string;
};

export function createEmptyInput(): NoteFrequencyInput {
  return {
    note: 'A',
    octave: 4,
    precision: 2,
    wavelengthUnit: 'm',
  };
}

export function createBlankInput(): NoteFrequencyInput {
  return createEmptyInput();
}
