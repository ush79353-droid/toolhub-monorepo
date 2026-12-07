/**
 * Pure chord spelling engine (no React / HTTP / Mongo).
 *
 * Spelling: root letter + diatonic degree letter, then accidental so the
 * pitch class matches the formula semitone. Double accidentals are
 * simplified to a common single-accidental / natural enharmonic.
 */

import { getChordType } from './chord-types';
import {
  DISCLAIMER,
  KEY_OPTIONS,
  MODEL_NOTE,
  ROOT_NOTES,
  type ChordInput,
  type ChordResult,
  type ChordToneResult,
  type ChordTypeId,
  type KeyId,
  type RootNoteId,
} from './types';

const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;
type Letter = (typeof LETTERS)[number];

const NATURAL_PC: Record<Letter, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
};

const SHARP_PC_NAMES = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
] as const;

const FLAT_PC_NAMES = [
  'C',
  'Db',
  'D',
  'Eb',
  'E',
  'F',
  'Gb',
  'G',
  'Ab',
  'A',
  'Bb',
  'B',
] as const;

/** Major scale degrees as semitone offsets from tonic. */
const MAJOR_SCALE_SEMITONES = [0, 2, 4, 5, 7, 9, 11] as const;

export function mod12(n: number): number {
  return ((n % 12) + 12) % 12;
}

export function parseRoot(root: RootNoteId): {
  letter: Letter;
  accidental: number;
  pitchClass: number;
  preferFlats: boolean;
  label: string;
} {
  const row = ROOT_NOTES.find((r) => r.id === root);
  if (!row) {
    throw new Error(`Unknown root: ${root}`);
  }
  const letter = root[0] as Letter;
  let accidental = 0;
  if (root.includes('#')) accidental = 1;
  else if (root.includes('b')) accidental = -1;
  const preferFlats = accidental < 0 || root === 'F';
  return {
    letter,
    accidental,
    pitchClass: row.pitchClass,
    preferFlats,
    label: row.label,
  };
}

function accidentalString(alteration: number): string {
  if (alteration === 0) return '';
  if (alteration === 1) return '#';
  if (alteration === -1) return 'b';
  if (alteration === 2) return '##';
  if (alteration === -2) return 'bb';
  // Rare extremes
  if (alteration > 2) return '#'.repeat(alteration);
  return 'b'.repeat(-alteration);
}

function formatNoteAscii(letter: Letter, accidental: number): string {
  return `${letter}${accidentalString(accidental)}`;
}

/**
 * Spell a chord tone from root letter + degree number + required pitch class.
 */
export function spellChordTone(
  rootLetter: Letter,
  preferFlats: boolean,
  degreeNumber: number,
  targetPc: number
): string {
  const letterIndex = LETTERS.indexOf(rootLetter);
  const degreeIndex = (degreeNumber - 1) % 7;
  const letter = LETTERS[(letterIndex + degreeIndex) % 7]!;
  const naturalPc = NATURAL_PC[letter];
  let alteration = targetPc - naturalPc;
  // Normalize alteration into a small range via octave wraps.
  while (alteration > 6) alteration -= 12;
  while (alteration < -6) alteration += 12;

  // Practical readability: collapse double accidentals to common enharmonics.
  if (alteration <= -2 || alteration >= 2) {
    return preferFlats
      ? FLAT_PC_NAMES[targetPc]!
      : SHARP_PC_NAMES[targetPc]!;
  }

  return formatNoteAscii(letter, alteration);
}

export function buildChordTones(
  root: RootNoteId,
  chordType: ChordTypeId
): ChordToneResult[] {
  const rootInfo = parseRoot(root);
  const def = getChordType(chordType);
  return def.tones.map((tone) => {
    const targetPc = mod12(rootInfo.pitchClass + tone.semitones);
    const note = spellChordTone(
      rootInfo.letter,
      rootInfo.preferFlats,
      tone.degreeNumber,
      targetPc
    );
    return {
      degree: tone.degree,
      intervalName: tone.intervalName,
      note,
      pitchClass: targetPc,
      semitones: tone.semitones,
    };
  });
}

export function chordDisplayName(
  root: RootNoteId,
  chordType: ChordTypeId
): string {
  const rootInfo = parseRoot(root);
  const def = getChordType(chordType);
  if (chordType === 'maj') return `${rootInfo.label} Major`;
  if (chordType === 'min') return `${rootInfo.label} Minor`;
  if (chordType === 'dim') return `${rootInfo.label} Diminished`;
  if (chordType === 'aug') return `${rootInfo.label} Augmented`;
  if (chordType === 'power') return `${rootInfo.label}5`;
  return `${rootInfo.label} ${def.shortName}`;
}

/** Pitch classes of a major or natural-minor key. */
export function keyPitchClasses(key: KeyId): number[] | null {
  if (key === 'none') return null;
  const isMinor = key.endsWith('m') && key.length > 1;
  const tonicId = (isMinor ? key.slice(0, -1) : key) as RootNoteId;
  const tonic = ROOT_NOTES.find((r) => r.id === tonicId);
  if (!tonic) return null;
  const offsets = isMinor
    ? // Natural minor = major scale from 6th degree relative: 0,2,3,5,7,8,10
      [0, 2, 3, 5, 7, 8, 10]
    : [...MAJOR_SCALE_SEMITONES];
  return offsets.map((o) => mod12(tonic.pitchClass + o));
}

export function chordInKey(
  pitchClasses: readonly number[],
  key: KeyId
): boolean | null {
  const pcs = keyPitchClasses(key);
  if (pcs == null) return null;
  const set = new Set(pcs);
  return pitchClasses.every((pc) => set.has(pc));
}

export function calculateChord(input: ChordInput): ChordResult {
  const def = getChordType(input.chordType);
  const rootInfo = parseRoot(input.root);
  const tones = buildChordTones(input.root, input.chordType);
  const notes = tones.map((t) => t.note);
  const pitchClasses = tones.map((t) => t.pitchClass);
  const formula = tones.map((t) => t.degree).join(', ');
  const intervals = tones.map((t) => t.intervalName);
  const chordName = chordDisplayName(input.root, input.chordType);
  const keyOpt = KEY_OPTIONS.find((k) => k.id === input.key);
  const inSelectedKey = chordInKey(pitchClasses, input.key);
  const keyLabel =
    input.key === 'none' ? null : (keyOpt?.label ?? input.key);

  const summaryText = [
    `Chord: ${chordName}`,
    `Root: ${rootInfo.label}`,
    `Type: ${def.label}`,
    `Notes: ${notes.join(', ')}`,
    `Formula: ${formula}`,
    `Intervals: ${intervals.join(', ')}`,
    keyLabel
      ? `Key ${keyLabel}: ${inSelectedKey ? 'all tones in key' : 'contains non-diatonic tones'}`
      : null,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    chordName,
    rootLabel: rootInfo.label,
    typeLabel: def.label,
    notes,
    notesJoined: notes.join(', '),
    formula,
    intervals,
    intervalsJoined: intervals.join(', '),
    tones,
    pitchClasses,
    inSelectedKey,
    keyLabel,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ChordResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}

/** One-octave keyboard labels (C→B) for visualization. */
export const KEYBOARD_PC_LABELS = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
] as const;

export function isBlackKey(pc: number): boolean {
  return [1, 3, 6, 8, 10].includes(pc);
}
