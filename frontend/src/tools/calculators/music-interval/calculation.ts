import {
  DISCLAIMER,
  MODEL_NOTE,
  NOTES,
  type IntervalDirection,
  type MusicIntervalInput,
  type MusicIntervalResult,
  type NoteId,
} from './types';

const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;
type Letter = (typeof LETTERS)[number];

/** Major/perfect prototypes from unison through seventh (semitones). */
const PROTO_SEMITONES = [0, 2, 4, 5, 7, 9, 11] as const;

const NUMBER_NAMES: Record<number, string> = {
  1: 'unison',
  2: 'second',
  3: 'third',
  4: 'fourth',
  5: 'fifth',
  6: 'sixth',
  7: 'seventh',
  8: 'octave',
  9: 'ninth',
  10: 'tenth',
  11: 'eleventh',
  12: 'twelfth',
  13: 'thirteenth',
  14: 'fourteenth',
  15: 'fifteenth',
};

export function getNote(id: NoteId) {
  const row = NOTES.find((n) => n.id === id);
  if (!row) throw new Error(`Unknown note: ${id}`);
  return row;
}

export function letterIndex(letter: Letter): number {
  return LETTERS.indexOf(letter);
}

/** Relative pitch number: octave × 12 + pitch class (C4 = 48). */
export function pitchNumber(noteId: NoteId, octave: number): number {
  return octave * 12 + getNote(noteId).pitchClass;
}

/**
 * Diatonic interval number from spelled letters + octaves.
 * Always ≥ 1 (unison).
 */
export function diatonicNumber(
  firstId: NoteId,
  firstOctave: number,
  secondId: NoteId,
  secondOctave: number,
): number {
  const a = getNote(firstId);
  const b = getNote(secondId);
  const steps =
    letterIndex(b.letter) -
    letterIndex(a.letter) +
    7 * (secondOctave - firstOctave);
  return Math.abs(steps) + 1;
}

function isPerfectClass(intervalNumber: number): boolean {
  const simple = ((intervalNumber - 1) % 7) + 1;
  return simple === 1 || simple === 4 || simple === 5;
}

/** Prototype (major or perfect) semitone count for a diatonic number. */
export function prototypeSemitones(intervalNumber: number): number {
  const idx = (intervalNumber - 1) % 7;
  const octaves = Math.floor((intervalNumber - 1) / 7);
  return PROTO_SEMITONES[idx]! + 12 * octaves;
}

export function qualityFromDiff(
  intervalNumber: number,
  actualSemitones: number,
): string {
  const proto = prototypeSemitones(intervalNumber);
  const diff = actualSemitones - proto;
  const perfect = isPerfectClass(intervalNumber);

  if (perfect) {
    if (diff === 0) return 'Perfect';
    if (diff === 1) return 'Augmented';
    if (diff >= 2) return 'Doubly augmented';
    if (diff === -1) return 'Diminished';
    return 'Doubly diminished';
  }

  if (diff === 0) return 'Major';
  if (diff === -1) return 'Minor';
  if (diff === 1) return 'Augmented';
  if (diff >= 2) return 'Doubly augmented';
  if (diff === -2) return 'Diminished';
  return 'Doubly diminished';
}

export function numberName(n: number): string {
  if (NUMBER_NAMES[n]) return NUMBER_NAMES[n]!;
  if (n > 15) return `${n}th`;
  return String(n);
}

export function formatIntervalName(
  quality: string,
  intervalNumber: number,
): string {
  const num = numberName(intervalNumber);
  if (quality === 'Perfect' && intervalNumber === 1) return 'Perfect unison';
  if (quality === 'Perfect' && intervalNumber === 8) return 'Perfect octave';
  return `${quality} ${num}`;
}

/**
 * Name the interval along the directed path from `from` → `to`
 * (from is the interval origin for spelling).
 */
function nameDirectedInterval(
  fromId: NoteId,
  fromOct: number,
  toId: NoteId,
  toOct: number,
  direction: IntervalDirection,
  displayFirstId: NoteId,
  displayFirstOct: number,
  displaySecondId: NoteId,
  displaySecondOct: number,
): MusicIntervalResult {
  const displayFirst = getNote(displayFirstId);
  const displaySecond = getNote(displaySecondId);
  const absSemi = Math.abs(pitchNumber(toId, toOct) - pitchNumber(fromId, fromOct));
  const intervalNumber = diatonicNumber(fromId, fromOct, toId, toOct);
  const quality = qualityFromDiff(intervalNumber, absSemi);
  const intervalName = formatIntervalName(quality, intervalNumber);
  const numName = numberName(intervalNumber);
  const firstPitchLabel = `${displayFirst.label}${displayFirstOct}`;
  const secondPitchLabel = `${displaySecond.label}${displaySecondOct}`;
  const isEnharmonicPair =
    displayFirst.pitchClass === displaySecond.pitchClass &&
    displayFirst.id !== displaySecond.id;

  const interpretation = `${direction === 'descending' ? 'Descending' : 'Ascending'} ${intervalName.toLowerCase()} from ${firstPitchLabel} to ${secondPitchLabel}: ${absSemi} semitone${absSemi === 1 ? '' : 's'}, spanning ${intervalNumber} letter position${intervalNumber === 1 ? '' : 's'} (${numName}).`;

  return {
    firstLabel: displayFirst.label,
    secondLabel: displaySecond.label,
    firstPitchLabel,
    secondPitchLabel,
    intervalName,
    quality,
    intervalNumber,
    numberName: numName,
    semitones: absSemi,
    signedSemitones: direction === 'descending' ? -absSemi : absSemi,
    direction,
    octaveSpan: Math.floor(absSemi / 12),
    isCompound: intervalNumber > 8,
    isEnharmonicPair,
    interpretation,
    summaryText: [
      `${firstPitchLabel} → ${secondPitchLabel}`,
      intervalName,
      `Semitones: ${absSemi}`,
      `Direction: ${direction}`,
      `Diatonic number: ${intervalNumber} (${numName})`,
    ].join('\n'),
    firstPitch: pitchNumber(displayFirstId, displayFirstOct),
    secondPitch: pitchNumber(displaySecondId, displaySecondOct),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateInterval(args: {
  firstNote: NoteId;
  secondNote: NoteId;
  firstOctave: number;
  secondOctave: number;
  direction: IntervalDirection;
}): MusicIntervalResult {
  const {
    firstNote,
    secondNote,
    firstOctave,
    secondOctave,
    direction,
  } = args;

  const p1 = pitchNumber(firstNote, firstOctave);
  const p2 = pitchNumber(secondNote, secondOctave);

  // Spelling path: for ascending, measure low→high by pitch when needed so
  // C4→G3 with ascending still names the upward respelling G3→C4.
  // For descending, measure high→low.
  if (direction === 'ascending') {
    if (p2 >= p1) {
      return nameDirectedInterval(
        firstNote,
        firstOctave,
        secondNote,
        secondOctave,
        direction,
        firstNote,
        firstOctave,
        secondNote,
        secondOctave,
      );
    }
    return nameDirectedInterval(
      secondNote,
      secondOctave,
      firstNote,
      firstOctave,
      direction,
      firstNote,
      firstOctave,
      secondNote,
      secondOctave,
    );
  }

  // descending
  if (p2 <= p1) {
    return nameDirectedInterval(
      firstNote,
      firstOctave,
      secondNote,
      secondOctave,
      direction,
      firstNote,
      firstOctave,
      secondNote,
      secondOctave,
    );
  }
  return nameDirectedInterval(
    secondNote,
    secondOctave,
    firstNote,
    firstOctave,
    direction,
    firstNote,
    firstOctave,
    secondNote,
    secondOctave,
  );
}

/** Chromatic distance mode: common spellings for N semitones. */
export function namesForSemitoneDistance(semitones: number): string[] {
  const n = Math.abs(Math.trunc(semitones));
  const simple = n % 12;
  const map: Record<number, string[]> = {
    0: ['Perfect unison'],
    1: ['Minor second', 'Augmented unison'],
    2: ['Major second', 'Diminished third'],
    3: ['Minor third', 'Augmented second'],
    4: ['Major third', 'Diminished fourth'],
    5: ['Perfect fourth', 'Augmented third'],
    6: ['Augmented fourth', 'Diminished fifth'],
    7: ['Perfect fifth', 'Diminished sixth'],
    8: ['Minor sixth', 'Augmented fifth'],
    9: ['Major sixth', 'Diminished seventh'],
    10: ['Minor seventh', 'Augmented sixth'],
    11: ['Major seventh', 'Diminished octave'],
  };
  if (n === 12) return ['Perfect octave', 'Diminished ninth'];
  const base = map[simple] ?? [`${simple} semitones`];
  if (n < 12) return base;
  const octaves = Math.floor(n / 12);
  return base.map(
    (name) =>
      `${name} (+${octaves} octave${octaves === 1 ? '' : 's'} / ${n} semitones)`,
  );
}

export function calculateFromInput(
  input: MusicIntervalInput,
): MusicIntervalResult {
  if (input.calcMode === 'from-distance') {
    const semi = Number.parseInt(input.semitoneDistance.trim(), 10);
    const names = namesForSemitoneDistance(semi);
    const direction = input.direction;
    const first = getNote(input.firstNote);
    const firstOct = Number.parseInt(input.firstOctave, 10) || 4;
    const delta = direction === 'descending' ? -Math.abs(semi) : Math.abs(semi);
    return {
      firstLabel: first.label,
      secondLabel: '—',
      firstPitchLabel: `${first.label}${firstOct}`,
      secondPitchLabel: '—',
      intervalName: names[0] ?? `${semi} semitones`,
      quality: names[0]?.split(' ')[0] ?? '—',
      intervalNumber: 0,
      numberName: '—',
      semitones: Math.abs(semi),
      signedSemitones: delta,
      direction,
      octaveSpan: Math.floor(Math.abs(semi) / 12),
      isCompound: Math.abs(semi) > 12,
      isEnharmonicPair: false,
      interpretation: `${Math.abs(semi)} semitone${Math.abs(semi) === 1 ? '' : 's'} may be spelled as: ${names.join('; ')}.`,
      summaryText: `Semitones: ${Math.abs(semi)}\n${names.join('\n')}`,
      firstPitch: pitchNumber(input.firstNote, firstOct),
      secondPitch: pitchNumber(input.firstNote, firstOct) + delta,
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
      alternateNames: names,
    };
  }

  return calculateInterval({
    firstNote: input.firstNote,
    secondNote: input.secondNote,
    firstOctave: Number.parseInt(input.firstOctave, 10),
    secondOctave: Number.parseInt(input.secondOctave, 10),
    direction: input.direction,
  });
}

export function formatResultSummary(
  result: MusicIntervalResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
