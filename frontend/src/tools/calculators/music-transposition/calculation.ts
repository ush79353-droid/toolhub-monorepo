import {
  DISCLAIMER,
  INTERVAL_OPTIONS,
  MODEL_NOTE,
  NOTES,
  type MusicTranspositionInput,
  type MusicTranspositionResult,
  type NoteId,
  type TransposedNoteRow,
} from './types';

const SHARP_PC: readonly NoteId[] = [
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
];

const FLAT_PC: readonly NoteId[] = [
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
];

/** Sharp-side major keys for spelling preference. */
const SHARP_KEYS = new Set<NoteId>([
  'C',
  'G',
  'D',
  'A',
  'E',
  'B',
  'F#',
  'C#',
  'D#',
  'G#',
  'A#',
]);

export function mod12(n: number): number {
  return ((n % 12) + 12) % 12;
}

export function getNote(id: NoteId) {
  const row = NOTES.find((n) => n.id === id);
  if (!row) throw new Error(`Unknown note: ${id}`);
  return row;
}

export function pretty(id: NoteId): string {
  return getNote(id).label;
}

export function spellPitchClass(pc: number, preferFlats: boolean): NoteId {
  const p = mod12(pc);
  return preferFlats ? FLAT_PC[p]! : SHARP_PC[p]!;
}

export function preferFlatsForKey(key: NoteId): boolean {
  if (key.includes('b') || key === 'F') return true;
  if (SHARP_KEYS.has(key)) return false;
  return getNote(key).preferFlats;
}

export function intervalLabel(semitones: number): string {
  const abs = Math.abs(semitones);
  const hit = INTERVAL_OPTIONS.find((o) => o.semitones === abs);
  if (hit) return hit.label.replace(/ \(\d+\)$/, '');
  if (abs === 0) return 'Perfect unison';
  return `${abs} semitones`;
}

export function signedInterval(
  method: MusicTranspositionInput['method'],
  direction: MusicTranspositionInput['direction'],
  intervalSemitones: number,
  originalKey: NoteId,
  targetKey: NoteId,
): number {
  if (method === 'key') {
    const delta = mod12(
      getNote(targetKey).pitchClass - getNote(originalKey).pitchClass,
    );
    // Shortest path: prefer ≤6 up, else down (or exact opposite)
    if (delta === 0) return 0;
    if (delta <= 6) return delta;
    return delta - 12;
  }
  const mag = Math.abs(intervalSemitones);
  return direction === 'down' ? -mag : mag;
}

export function transposePitch(
  pc: number,
  signed: number,
): { pc: number; octaveDelta: number } {
  const raw = pc + signed;
  const outPc = mod12(raw);
  const octaveDelta = Math.floor(raw / 12) - Math.floor(pc / 12);
  // When pc is 0-11 only: octaveDelta from signed crossing
  const cross = Math.floor((pc + signed) / 12);
  return { pc: outPc, octaveDelta: cross };
}

/** Absolute MIDI-like: octave*12+pc; octave null means pitch-class only. */
export function transposeAbsolute(
  pc: number,
  octave: number | null,
  signed: number,
): { pc: number; octave: number | null } {
  if (octave == null) {
    return { pc: mod12(pc + signed), octave: null };
  }
  const abs = octave * 12 + pc + signed;
  const newOct = Math.floor(abs / 12);
  const newPc = mod12(abs);
  return { pc: newPc, octave: newOct };
}

function parseOctave(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^-?\d+$/.test(t)) return null;
  const n = Number.parseInt(t, 10);
  if (n < 0 || n > 9) return null;
  return n;
}

export function calculateMusicTransposition(
  input: MusicTranspositionInput,
): MusicTranspositionResult {
  const count = input.noteCount;
  const signed = signedInterval(
    input.method,
    input.direction,
    input.intervalSemitones,
    input.originalKey,
    input.targetKey,
  );

  const preferFlats =
    input.method === 'key'
      ? preferFlatsForKey(input.targetKey)
      : signed < 0
        ? true
        : false;

  const direction: MusicTranspositionInput['direction'] =
    signed < 0 ? 'down' : 'up';

  const rows: TransposedNoteRow[] = [];
  for (let i = 0; i < count; i++) {
    const noteId = input.notes[i] ?? 'C';
    const src = getNote(noteId);
    const oct = parseOctave(input.octaves[i] ?? '');
    const next = transposeAbsolute(src.pitchClass, oct, signed);
    const outId = spellPitchClass(next.pc, preferFlats);
    const origLabel =
      oct == null ? pretty(noteId) : `${pretty(noteId)}${oct}`;
    const outLabel =
      next.octave == null
        ? pretty(outId)
        : `${pretty(outId)}${next.octave}`;
    rows.push({
      original: origLabel,
      transposed: outLabel,
      originalPc: src.pitchClass,
      transposedPc: next.pc,
      originalOctave: oct,
      transposedOctave: next.octave,
    });
  }

  const originalJoined = rows.map((r) => r.original).join(' – ');
  const transposedJoined = rows.map((r) => r.transposed).join(' – ');
  const label = intervalLabel(signed);
  const signedText = `${signed >= 0 ? '+' : ''}${signed} semitone${Math.abs(signed) === 1 ? '' : 's'}`;

  const originalKeyLabel =
    input.method === 'key' ? pretty(input.originalKey) : null;
  const targetKeyLabel =
    input.method === 'key' ? pretty(input.targetKey) : null;

  const interpretation =
    input.method === 'key'
      ? `Key ${originalKeyLabel} → ${targetKeyLabel} (${signedText}, ${label}): ${originalJoined} becomes ${transposedJoined}.`
      : `Interval ${label} ${direction} (${signedText}): ${originalJoined} becomes ${transposedJoined}.`;

  return {
    method: input.method,
    direction,
    signedSemitones: signed,
    intervalLabel: label,
    originalKeyLabel,
    targetKeyLabel,
    originalJoined,
    transposedJoined,
    rows,
    interpretation,
    summaryText: [
      `Original: ${originalJoined}`,
      `Transposed: ${transposedJoined}`,
      `Shift: ${signedText} (${label})`,
      input.method === 'key'
        ? `Keys: ${originalKeyLabel} → ${targetKeyLabel}`
        : `Direction: ${direction}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: MusicTranspositionResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}`;
}

/** Helpers for key-scale demos / tests. */
export function transposeNoteIds(
  notes: readonly NoteId[],
  signed: number,
  preferFlats: boolean,
): NoteId[] {
  return notes.map((id) =>
    spellPitchClass(getNote(id).pitchClass + signed, preferFlats),
  );
}
