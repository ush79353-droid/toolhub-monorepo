/**
 * Pure chord-transposition engine (no React / HTTP / Mongo).
 * Reuses Chord Calculator spelling + formula registry.
 *
 * N_new = (N_original ± S) mod 12 — applied to the root; the chord is
 * rebuilt from the new root with the same quality so every tone shifts
 * by the same interval and spelling stays degree-aware.
 */

import {
  buildChordTones,
  chordDisplayName,
  mod12,
  parseRoot,
} from '../chord/calculation';
import { getChordType } from '../chord/chord-types';
import { ROOT_NOTES, type ChordTypeId, type RootNoteId } from '../chord/types';
import {
  DISCLAIMER,
  INTERVAL_OPTIONS,
  MODEL_NOTE,
  type ChordTransposerInput,
  type ChordTransposerResult,
  type TransposeDirection,
} from './types';

/** Compact chord symbol for charts (Cmaj, Am7, …). */
export function chordSymbol(root: RootNoteId, chordType: ChordTypeId): string {
  const ascii = root;
  switch (chordType) {
    case 'maj':
      return `${ascii}maj`;
    case 'min':
      return `${ascii}m`;
    case 'dim':
      return `${ascii}dim`;
    case 'aug':
      return `${ascii}aug`;
    case 'sus2':
      return `${ascii}sus2`;
    case 'sus4':
      return `${ascii}sus4`;
    case 'maj7':
      return `${ascii}maj7`;
    case 'min7':
      return `${ascii}m7`;
    case 'dom7':
      return `${ascii}7`;
    case 'dim7':
      return `${ascii}dim7`;
    case 'halfDim7':
      return `${ascii}m7b5`;
    case 'minMaj7':
      return `${ascii}mMaj7`;
    case 'maj6':
      return `${ascii}6`;
    case 'min6':
      return `${ascii}m6`;
    case 'add9':
      return `${ascii}add9`;
    case 'maj9':
      return `${ascii}maj9`;
    case 'min9':
      return `${ascii}m9`;
    case 'dom9':
      return `${ascii}9`;
    case 'dom11':
      return `${ascii}11`;
    case 'dom13':
      return `${ascii}13`;
    default:
      return ascii;
  }
}

/**
 * Pick a RootNoteId for a pitch class, preferring flats or sharps.
 * Naturals (C D E F G A B) always use the natural spelling.
 */
export function rootForPitchClass(
  pitchClass: number,
  preferFlats: boolean
): RootNoteId {
  const pc = mod12(pitchClass);
  const matches = ROOT_NOTES.filter((r) => r.pitchClass === pc);
  if (matches.length === 0) {
    throw new Error(`No root for pitch class ${pc}`);
  }
  if (matches.length === 1) return matches[0]!.id;

  const natural = matches.find(
    (r) => !r.id.includes('#') && !r.id.includes('b')
  );
  if (natural) return natural.id;

  const flat = matches.find((r) => r.id.includes('b'));
  const sharp = matches.find((r) => r.id.includes('#'));
  if (preferFlats && flat) return flat.id;
  if (!preferFlats && sharp) return sharp.id;
  return (flat ?? sharp ?? matches[0]!).id;
}

export function ascendingInterval(
  from: RootNoteId,
  to: RootNoteId
): number {
  const a = parseRoot(from).pitchClass;
  const b = parseRoot(to).pitchClass;
  return mod12(b - a);
}

export function resolveAppliedSemitones(input: ChordTransposerInput): number {
  if (input.method === 'key') {
    return ascendingInterval(input.root, input.destinationRoot);
  }
  const s = Math.trunc(input.intervalSemitones);
  // Normalize to 0–12 for named intervals; allow larger values modulo later.
  return Math.max(0, s);
}

export function intervalLabelFor(semitones: number): string {
  const named = INTERVAL_OPTIONS.find((o) => o.semitones === semitones);
  if (named) return named.label;
  return `${semitones} semitone${semitones === 1 ? '' : 's'}`;
}

export function preferFlatsForTranspose(
  originalRoot: RootNoteId,
  direction: TransposeDirection,
  newPc: number,
  destinationRoot?: RootNoteId
): boolean {
  if (destinationRoot) {
    return parseRoot(destinationRoot).preferFlats;
  }
  if (direction === 'down') return true;
  // Upward motion: inherit original preference, but bias flats when landing
  // on flat-friendly pitch classes after downward-leaning roots.
  const orig = parseRoot(originalRoot);
  if (orig.preferFlats) return true;
  // Common readable flats: Bb Eb Ab Db Gb
  const flatFriendly = new Set([1, 3, 6, 8, 10]);
  // When moving up into a black key from a natural that often uses sharps,
  // keep sharps (C→C#, D→D#). When original was F or flats, prefer flats.
  if (orig.label === 'F' || orig.preferFlats) return true;
  return flatFriendly.has(newPc) && direction === 'down';
}

export function transposeRoot(
  root: RootNoteId,
  semitones: number,
  direction: TransposeDirection,
  spellingHint?: RootNoteId
): RootNoteId {
  const info = parseRoot(root);
  const delta = direction === 'up' ? semitones : -semitones;
  const newPc = mod12(info.pitchClass + delta);
  const preferFlats = preferFlatsForTranspose(
    root,
    direction,
    newPc,
    spellingHint
  );
  return rootForPitchClass(newPc, preferFlats);
}

export function calculateTranspose(
  input: ChordTransposerInput
): ChordTransposerResult {
  const def = getChordType(input.chordType);
  const rootInfo = parseRoot(input.root);
  const applied = resolveAppliedSemitones(input);
  const spellingHint =
    input.method === 'key' && input.direction === 'up'
      ? input.destinationRoot
      : undefined;
  const newRoot = transposeRoot(
    input.root,
    applied,
    input.direction,
    spellingHint
  );
  const newRootInfo = parseRoot(newRoot);

  const originalTones = buildChordTones(input.root, input.chordType);
  const transposedTones = buildChordTones(newRoot, input.chordType);

  const originalNotes = originalTones.map((t) => t.note);
  const transposedNotes = transposedTones.map((t) => t.note);
  const originalChordName = chordDisplayName(input.root, input.chordType);
  const transposedChordName = chordDisplayName(newRoot, input.chordType);
  const originalSymbol = chordSymbol(input.root, input.chordType);
  const transposedSymbol = chordSymbol(newRoot, input.chordType);
  const formula = def.tones.map((t) => t.degree).join(', ');
  const intervalLabel = intervalLabelFor(applied);
  const dirLabel = input.direction === 'up' ? 'Up' : 'Down';
  const methodLabel =
    input.method === 'interval'
      ? `Interval: ${intervalLabel}`
      : `Key → ${parseRoot(input.destinationRoot).label} (${intervalLabel})`;
  const transpositionSummary = `${intervalLabel} — ${dirLabel}`;

  const summaryText = [
    `Original: ${originalChordName} (${originalSymbol})`,
    `Notes: ${originalNotes.join(' – ')}`,
    `Transpose: ${methodLabel}, ${dirLabel}`,
    `Result: ${transposedChordName} (${transposedSymbol})`,
    `Notes: ${transposedNotes.join(' – ')}`,
  ].join('\n');

  return {
    originalChordName,
    originalSymbol,
    originalNotes,
    originalJoined: originalNotes.join(' – '),
    originalRootLabel: rootInfo.label,
    typeLabel: def.label,
    formula,
    method: input.method,
    direction: input.direction,
    appliedSemitones: applied,
    intervalLabel,
    transpositionSummary,
    transposedChordName,
    transposedSymbol,
    transposedRoot: newRoot,
    transposedRootLabel: newRootInfo.label,
    transposedNotes,
    transposedJoined: transposedNotes.join(' – '),
    originalPitchClasses: originalTones.map((t) => t.pitchClass),
    transposedPitchClasses: transposedTones.map((t) => t.pitchClass),
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: ChordTransposerResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
