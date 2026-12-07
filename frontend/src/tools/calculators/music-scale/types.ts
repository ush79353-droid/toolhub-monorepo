/**
 * Music Scale Calculator — root + scale family → spelled notes / degrees.
 */

export type RootOptionId =
  | 'C'
  | 'Cs'
  | 'D'
  | 'Ds'
  | 'E'
  | 'F'
  | 'Fs'
  | 'G'
  | 'Gs'
  | 'A'
  | 'As'
  | 'B';

export type ScaleId =
  | 'major'
  | 'natural-minor'
  | 'harmonic-minor'
  | 'melodic-minor'
  | 'harmonic-major'
  | 'ionian'
  | 'dorian'
  | 'phrygian'
  | 'lydian'
  | 'mixolydian'
  | 'aeolian'
  | 'locrian'
  | 'major-pentatonic'
  | 'minor-pentatonic'
  | 'egyptian-pentatonic'
  | 'hirajoshi'
  | 'major-blues'
  | 'minor-blues'
  | 'chromatic'
  | 'whole-tone'
  | 'diminished-wh'
  | 'diminished-hw'
  | 'double-harmonic'
  | 'neapolitan-major'
  | 'neapolitan-minor';

export type ScaleVariation = 'ascending' | 'descending' | 'natural';

export type DisplayMode = 'everything' | 'notes' | 'intervals' | 'formula';

export type ScaleFamily =
  | 'Major / minor'
  | 'Mode'
  | 'Pentatonic / blues'
  | 'Symmetric / other';

/** Root picker: one option per pitch class; flat-leaning pairs prefer flats. */
export const ROOT_OPTIONS: readonly {
  id: RootOptionId;
  label: string;
  letter: 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B';
  accidental: number;
  pitchClass: number;
  preferFlats: boolean;
}[] = [
  { id: 'C', label: 'C', letter: 'C', accidental: 0, pitchClass: 0, preferFlats: false },
  { id: 'Cs', label: 'C♯ / D♭', letter: 'C', accidental: 1, pitchClass: 1, preferFlats: false },
  { id: 'D', label: 'D', letter: 'D', accidental: 0, pitchClass: 2, preferFlats: false },
  { id: 'Ds', label: 'D♯ / E♭', letter: 'E', accidental: -1, pitchClass: 3, preferFlats: true },
  { id: 'E', label: 'E', letter: 'E', accidental: 0, pitchClass: 4, preferFlats: false },
  { id: 'F', label: 'F', letter: 'F', accidental: 0, pitchClass: 5, preferFlats: true },
  { id: 'Fs', label: 'F♯ / G♭', letter: 'F', accidental: 1, pitchClass: 6, preferFlats: false },
  { id: 'G', label: 'G', letter: 'G', accidental: 0, pitchClass: 7, preferFlats: false },
  { id: 'Gs', label: 'G♯ / A♭', letter: 'A', accidental: -1, pitchClass: 8, preferFlats: true },
  { id: 'A', label: 'A', letter: 'A', accidental: 0, pitchClass: 9, preferFlats: false },
  { id: 'As', label: 'A♯ / B♭', letter: 'B', accidental: -1, pitchClass: 10, preferFlats: true },
  { id: 'B', label: 'B', letter: 'B', accidental: 0, pitchClass: 11, preferFlats: false },
];

export const DISPLAY_MODES: readonly { id: DisplayMode; label: string }[] = [
  { id: 'everything', label: 'Everything' },
  { id: 'notes', label: 'Notes only' },
  { id: 'intervals', label: 'Intervals only' },
  { id: 'formula', label: 'Scale formula only' },
];

export const MODEL_NOTE =
  'Heptatonic scales are spelled letter-by-letter from the root, then accidentals are set so each degree matches its target pitch class. Melodic minor descending uses the natural-minor spelling.';

export const DISCLAIMER =
  'Educational equal-temperament scale generator. Historical and regional spellings may differ. Melodic minor “classical” descending form follows natural minor.';

export const GUIDANCE_NOTE =
  'Pick a root, scale type, and variation, then review notes, formula, and the highlighted piano. Display filters which result sections appear.';

export interface MusicScaleInput {
  root: RootOptionId;
  scaleId: ScaleId;
  variation: ScaleVariation;
  display: DisplayMode;
}

export interface ScaleTone {
  degree: string;
  degreeNumber: number;
  note: string;
  notePretty: string;
  pitchClass: number;
  semitones: number;
  functionName: string;
}

export interface MusicScaleResult {
  scaleName: string;
  rootLabel: string;
  family: ScaleFamily;
  notes: readonly string[];
  notesPretty: readonly string[];
  notesJoined: string;
  notesPrettyJoined: string;
  formulaDegrees: string;
  intervalPattern: string;
  stepPattern: readonly number[];
  semitoneOffsets: readonly number[];
  semitoneJoined: string;
  toneCount: number;
  tones: readonly ScaleTone[];
  variation: ScaleVariation;
  display: DisplayMode;
  interpretation: string;
  summaryText: string;
  pitchClasses: readonly number[];
  modelNote: string;
  disclaimer: string;
}

export type MusicScaleFieldErrors = {
  root?: string;
  scaleId?: string;
  variation?: string;
  display?: string;
  form?: string;
};

export function createEmptyInput(): MusicScaleInput {
  return {
    root: 'C',
    scaleId: 'major',
    variation: 'ascending',
    display: 'everything',
  };
}

export function createBlankInput(): MusicScaleInput {
  return createEmptyInput();
}
