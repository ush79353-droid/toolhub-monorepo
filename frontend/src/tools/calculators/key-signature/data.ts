import type { KeyId, KeySignatureDef } from './types';

/**
 * All 15 major + 15 minor common-practice spellings.
 * Relative pairs share sharps/flats; fifthsIndex: 0 at C/Am, +1 per sharp, −1 per flat.
 */
export const KEY_SIGNATURES: readonly KeySignatureDef[] = [
  // Majors — sharp side
  { id: 'C', label: 'C major', tonic: 'C', mode: 'major', sharps: 0, flats: 0, relativeId: 'Am', parallelId: 'Cm', enharmonicId: null, fifthsIndex: 0 },
  { id: 'G', label: 'G major', tonic: 'G', mode: 'major', sharps: 1, flats: 0, relativeId: 'Em', parallelId: 'Gm', enharmonicId: null, fifthsIndex: 1 },
  { id: 'D', label: 'D major', tonic: 'D', mode: 'major', sharps: 2, flats: 0, relativeId: 'Bm', parallelId: 'Dm', enharmonicId: null, fifthsIndex: 2 },
  { id: 'A', label: 'A major', tonic: 'A', mode: 'major', sharps: 3, flats: 0, relativeId: 'F#m', parallelId: 'Am', enharmonicId: null, fifthsIndex: 3 },
  { id: 'E', label: 'E major', tonic: 'E', mode: 'major', sharps: 4, flats: 0, relativeId: 'C#m', parallelId: 'Em', enharmonicId: null, fifthsIndex: 4 },
  { id: 'B', label: 'B major', tonic: 'B', mode: 'major', sharps: 5, flats: 0, relativeId: 'G#m', parallelId: 'Bm', enharmonicId: 'Cb', fifthsIndex: 5 },
  { id: 'F#', label: 'F♯ major', tonic: 'F♯', mode: 'major', sharps: 6, flats: 0, relativeId: 'D#m', parallelId: 'F#m', enharmonicId: 'Gb', fifthsIndex: 6 },
  { id: 'C#', label: 'C♯ major', tonic: 'C♯', mode: 'major', sharps: 7, flats: 0, relativeId: 'A#m', parallelId: 'C#m', enharmonicId: 'Db', fifthsIndex: 7 },
  // Majors — flat side
  { id: 'F', label: 'F major', tonic: 'F', mode: 'major', sharps: 0, flats: 1, relativeId: 'Dm', parallelId: 'Fm', enharmonicId: null, fifthsIndex: -1 },
  { id: 'Bb', label: 'B♭ major', tonic: 'B♭', mode: 'major', sharps: 0, flats: 2, relativeId: 'Gm', parallelId: 'Bbm', enharmonicId: null, fifthsIndex: -2 },
  { id: 'Eb', label: 'E♭ major', tonic: 'E♭', mode: 'major', sharps: 0, flats: 3, relativeId: 'Cm', parallelId: 'Ebm', enharmonicId: null, fifthsIndex: -3 },
  { id: 'Ab', label: 'A♭ major', tonic: 'A♭', mode: 'major', sharps: 0, flats: 4, relativeId: 'Fm', parallelId: 'Abm', enharmonicId: null, fifthsIndex: -4 },
  { id: 'Db', label: 'D♭ major', tonic: 'D♭', mode: 'major', sharps: 0, flats: 5, relativeId: 'Bbm', parallelId: 'C#m', enharmonicId: 'C#', fifthsIndex: -5 },
  { id: 'Gb', label: 'G♭ major', tonic: 'G♭', mode: 'major', sharps: 0, flats: 6, relativeId: 'Ebm', parallelId: 'F#m', enharmonicId: 'F#', fifthsIndex: -6 },
  { id: 'Cb', label: 'C♭ major', tonic: 'C♭', mode: 'major', sharps: 0, flats: 7, relativeId: 'Abm', parallelId: 'Bm', enharmonicId: 'B', fifthsIndex: -7 },
  // Minors — sharp side
  { id: 'Am', label: 'A minor', tonic: 'A', mode: 'minor', sharps: 0, flats: 0, relativeId: 'C', parallelId: 'A', enharmonicId: null, fifthsIndex: 0 },
  { id: 'Em', label: 'E minor', tonic: 'E', mode: 'minor', sharps: 1, flats: 0, relativeId: 'G', parallelId: 'E', enharmonicId: null, fifthsIndex: 1 },
  { id: 'Bm', label: 'B minor', tonic: 'B', mode: 'minor', sharps: 2, flats: 0, relativeId: 'D', parallelId: 'B', enharmonicId: null, fifthsIndex: 2 },
  { id: 'F#m', label: 'F♯ minor', tonic: 'F♯', mode: 'minor', sharps: 3, flats: 0, relativeId: 'A', parallelId: 'F#', enharmonicId: null, fifthsIndex: 3 },
  { id: 'C#m', label: 'C♯ minor', tonic: 'C♯', mode: 'minor', sharps: 4, flats: 0, relativeId: 'E', parallelId: 'C#', enharmonicId: null, fifthsIndex: 4 },
  { id: 'G#m', label: 'G♯ minor', tonic: 'G♯', mode: 'minor', sharps: 5, flats: 0, relativeId: 'B', parallelId: 'Ab', enharmonicId: 'Abm', fifthsIndex: 5 },
  { id: 'D#m', label: 'D♯ minor', tonic: 'D♯', mode: 'minor', sharps: 6, flats: 0, relativeId: 'F#', parallelId: 'Eb', enharmonicId: 'Ebm', fifthsIndex: 6 },
  { id: 'A#m', label: 'A♯ minor', tonic: 'A♯', mode: 'minor', sharps: 7, flats: 0, relativeId: 'C#', parallelId: 'Bb', enharmonicId: 'Bbm', fifthsIndex: 7 },
  // Minors — flat side
  { id: 'Dm', label: 'D minor', tonic: 'D', mode: 'minor', sharps: 0, flats: 1, relativeId: 'F', parallelId: 'D', enharmonicId: null, fifthsIndex: -1 },
  { id: 'Gm', label: 'G minor', tonic: 'G', mode: 'minor', sharps: 0, flats: 2, relativeId: 'Bb', parallelId: 'G', enharmonicId: null, fifthsIndex: -2 },
  { id: 'Cm', label: 'C minor', tonic: 'C', mode: 'minor', sharps: 0, flats: 3, relativeId: 'Eb', parallelId: 'C', enharmonicId: null, fifthsIndex: -3 },
  { id: 'Fm', label: 'F minor', tonic: 'F', mode: 'minor', sharps: 0, flats: 4, relativeId: 'Ab', parallelId: 'F', enharmonicId: null, fifthsIndex: -4 },
  { id: 'Bbm', label: 'B♭ minor', tonic: 'B♭', mode: 'minor', sharps: 0, flats: 5, relativeId: 'Db', parallelId: 'Bb', enharmonicId: 'A#m', fifthsIndex: -5 },
  { id: 'Ebm', label: 'E♭ minor', tonic: 'E♭', mode: 'minor', sharps: 0, flats: 6, relativeId: 'Gb', parallelId: 'Eb', enharmonicId: 'D#m', fifthsIndex: -6 },
  { id: 'Abm', label: 'A♭ minor', tonic: 'A♭', mode: 'minor', sharps: 0, flats: 7, relativeId: 'Cb', parallelId: 'Ab', enharmonicId: 'G#m', fifthsIndex: -7 },
];

const byId = new Map(KEY_SIGNATURES.map((k) => [k.id, k]));

export function getKey(id: KeyId): KeySignatureDef {
  const k = byId.get(id);
  if (!k) throw new Error(`Unknown key id: ${id}`);
  return k;
}

export function majorKeys(): KeySignatureDef[] {
  return KEY_SIGNATURES.filter((k) => k.mode === 'major');
}

export function minorKeys(): KeySignatureDef[] {
  return KEY_SIGNATURES.filter((k) => k.mode === 'minor');
}

export function findBySharps(count: number, mode: 'major' | 'minor'): KeySignatureDef | undefined {
  return KEY_SIGNATURES.find((k) => k.mode === mode && k.sharps === count && k.flats === 0);
}

export function findByFlats(count: number, mode: 'major' | 'minor'): KeySignatureDef | undefined {
  return KEY_SIGNATURES.find((k) => k.mode === mode && k.flats === count && k.sharps === 0);
}

/** Dropdown options: unique tonic spellings with preferred major ids for from-key. */
export const TONIC_OPTIONS: readonly { id: KeyId; label: string; majorId: KeyId; minorId: KeyId }[] = [
  { id: 'C', label: 'C', majorId: 'C', minorId: 'Cm' },
  { id: 'C#', label: 'C♯ / D♭', majorId: 'C#', minorId: 'C#m' },
  { id: 'D', label: 'D', majorId: 'D', minorId: 'Dm' },
  { id: 'Eb', label: 'D♯ / E♭', majorId: 'Eb', minorId: 'Ebm' },
  { id: 'E', label: 'E', majorId: 'E', minorId: 'Em' },
  { id: 'F', label: 'F', majorId: 'F', minorId: 'Fm' },
  { id: 'F#', label: 'F♯ / G♭', majorId: 'F#', minorId: 'F#m' },
  { id: 'G', label: 'G', majorId: 'G', minorId: 'Gm' },
  { id: 'Ab', label: 'G♯ / A♭', majorId: 'Ab', minorId: 'Abm' },
  { id: 'A', label: 'A', majorId: 'A', minorId: 'Am' },
  { id: 'Bb', label: 'A♯ / B♭', majorId: 'Bb', minorId: 'Bbm' },
  { id: 'B', label: 'B', majorId: 'B', minorId: 'Bm' },
];

/** Map a tonic option + mode to a concrete KeyId (prefer sharp-side for ambiguous pairs when major). */
export function resolveTonicOption(optionId: KeyId, mode: 'major' | 'minor'): KeyId {
  const opt = TONIC_OPTIONS.find((o) => o.id === optionId);
  if (!opt) {
    const k = byId.get(optionId);
    if (k) return k.id;
    return mode === 'major' ? 'C' : 'Am';
  }
  return mode === 'major' ? opt.majorId : opt.minorId;
}

/** Prefer flat-side spelling for some enharmonic pairs when user picks flat-leaning option. */
export function resolveTonicWithSpelling(
  optionId: KeyId,
  mode: 'major' | 'minor',
  preferFlats: boolean,
): KeyId {
  const base = resolveTonicOption(optionId, mode);
  if (!preferFlats) return base;
  const k = getKey(base);
  if (k.enharmonicId) {
    const enh = getKey(k.enharmonicId);
    if (enh.flats > 0 && k.sharps > 0) return k.enharmonicId;
  }
  // Flat-leaning options already use flat majors
  if (optionId === 'Eb' && mode === 'major') return 'Eb';
  if (optionId === 'Ab' && mode === 'major') return 'Ab';
  if (optionId === 'Bb' && mode === 'major') return 'Bb';
  if (optionId === 'C#' && mode === 'major' && preferFlats) return 'Db';
  if (optionId === 'F#' && mode === 'major' && preferFlats) return 'Gb';
  if (optionId === 'B' && mode === 'major' && preferFlats) return 'Cb';
  if (optionId === 'Eb' && mode === 'minor') return preferFlats ? 'Ebm' : 'D#m';
  if (optionId === 'Ab' && mode === 'minor') return preferFlats ? 'Abm' : 'G#m';
  if (optionId === 'Bb' && mode === 'minor') return preferFlats ? 'Bbm' : 'A#m';
  if (optionId === 'C#' && mode === 'minor') return 'C#m';
  if (optionId === 'F#' && mode === 'minor') return 'F#m';
  return base;
}

export const CIRCLE_MAJOR_ORDER: readonly KeyId[] = [
  'C',
  'G',
  'D',
  'A',
  'E',
  'B',
  'F#',
  'Db',
  'Ab',
  'Eb',
  'Bb',
  'F',
];

export const CIRCLE_MINOR_ORDER: readonly KeyId[] = [
  'Am',
  'Em',
  'Bm',
  'F#m',
  'C#m',
  'G#m',
  'Ebm',
  'Bbm',
  'Fm',
  'Cm',
  'Gm',
  'Dm',
];
