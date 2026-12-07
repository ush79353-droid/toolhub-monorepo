/**
 * Key Signature Calculator — major/minor signatures, relatives, enharmonics.
 */

export type KeyMode = 'major' | 'minor';

export type CalcMode =
  | 'from-key'
  | 'from-sharps'
  | 'from-flats'
  | 'relative'
  | 'parallel'
  | 'enharmonic';

/** Canonical tonic spelling ids used in the registry. */
export type KeyId =
  | 'C'
  | 'G'
  | 'D'
  | 'A'
  | 'E'
  | 'B'
  | 'F#'
  | 'C#'
  | 'F'
  | 'Bb'
  | 'Eb'
  | 'Ab'
  | 'Db'
  | 'Gb'
  | 'Cb'
  | 'Am'
  | 'Em'
  | 'Bm'
  | 'F#m'
  | 'C#m'
  | 'G#m'
  | 'D#m'
  | 'A#m'
  | 'Dm'
  | 'Gm'
  | 'Cm'
  | 'Fm'
  | 'Bbm'
  | 'Ebm'
  | 'Abm';

export const SHARP_ORDER = [
  'F♯',
  'C♯',
  'G♯',
  'D♯',
  'A♯',
  'E♯',
  'B♯',
] as const;

export const FLAT_ORDER = [
  'B♭',
  'E♭',
  'A♭',
  'D♭',
  'G♭',
  'C♭',
  'F♭',
] as const;

/** Staff positions for treble clef accidentals (y of notehead center, line 0 = top). */
export const SHARP_STAFF_Y = [62, 38, 70, 46, 78, 54, 86] as const;
export const FLAT_STAFF_Y = [54, 78, 46, 70, 38, 62, 30] as const;

export interface KeySignatureDef {
  id: KeyId;
  label: string;
  tonic: string;
  mode: KeyMode;
  sharps: number;
  flats: number;
  relativeId: KeyId;
  parallelId: KeyId;
  enharmonicId: KeyId | null;
  /** Circle-of-fifths index: 0 = C/Am, +sharps, −flats conceptually via fifths. */
  fifthsIndex: number;
}

export const CALC_MODES: readonly { id: CalcMode; label: string }[] = [
  { id: 'from-key', label: 'Find key signature from a musical key' },
  { id: 'from-sharps', label: 'Identify a key from the number of sharps' },
  { id: 'from-flats', label: 'Identify a key from the number of flats' },
  { id: 'relative', label: 'Find relative major or minor' },
  { id: 'parallel', label: 'Find parallel major or minor' },
  { id: 'enharmonic', label: 'Find enharmonic equivalent' },
];

export const MODEL_NOTE =
  'Signatures use the standard sharp order F♯–B♯ and flat order B♭–F♭. Relative keys share a signature; parallel keys share a tonic letter with different modes.';

export const DISCLAIMER =
  'Educational music-theory aid for common-practice key signatures. Contemporary scores may use custom accidentals or no signature.';

export const GUIDANCE_NOTE =
  'Choose a mode, pick a key (or sharps/flats), then review accidentals, relatives, parallels, and the staff / circle of fifths.';

export interface KeySignatureInput {
  calcMode: CalcMode;
  keyId: KeyId;
  mode: KeyMode;
  sharpCount: string;
  flatCount: string;
}

export interface KeySignatureResult {
  keyId: KeyId;
  keyLabel: string;
  mode: KeyMode;
  sharps: number;
  flats: number;
  accidentals: readonly string[];
  accidentalsJoined: string;
  relativeId: KeyId;
  relativeLabel: string;
  parallelId: KeyId;
  parallelLabel: string;
  enharmonicId: KeyId | null;
  enharmonicLabel: string | null;
  interpretation: string;
  fifthsIndex: number;
  majorForCount: KeyId;
  minorForCount: KeyId;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type KeySignatureFieldErrors = {
  keyId?: string;
  sharpCount?: string;
  flatCount?: string;
  form?: string;
};

export function createEmptyInput(): KeySignatureInput {
  return {
    calcMode: 'from-key',
    keyId: 'C',
    mode: 'major',
    sharpCount: '0',
    flatCount: '0',
  };
}

export function createBlankInput(): KeySignatureInput {
  return createEmptyInput();
}
