import { getScaleDef } from './scales';
import {
  DISCLAIMER,
  MODEL_NOTE,
  ROOT_OPTIONS,
  type MusicScaleInput,
  type MusicScaleResult,
  type RootOptionId,
  type ScaleTone,
  type ScaleVariation,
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

const SHARP_PC = [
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

const FLAT_PC = [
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

const PRETTY: Record<string, string> = {
  C: 'C',
  'C#': 'C♯',
  Db: 'D♭',
  D: 'D',
  'D#': 'D♯',
  Eb: 'E♭',
  E: 'E',
  F: 'F',
  'F#': 'F♯',
  Gb: 'G♭',
  G: 'G',
  'G#': 'G♯',
  Ab: 'A♭',
  A: 'A',
  'A#': 'A♯',
  Bb: 'B♭',
  B: 'B',
  'C##': 'C𝄪',
  'D##': 'D𝄪',
  'F##': 'F𝄪',
  'G##': 'G𝄪',
  'A##': 'A𝄪',
  Cbb: 'C𝄫',
  Dbb: 'D𝄫',
  Ebb: 'E𝄫',
  Fbb: 'F𝄫',
  Gbb: 'G𝄫',
  Abb: 'A𝄫',
  Bbb: 'B𝄫',
};

export function mod12(n: number): number {
  return ((n % 12) + 12) % 12;
}

export function getRoot(id: RootOptionId) {
  const row = ROOT_OPTIONS.find((r) => r.id === id);
  if (!row) throw new Error(`Unknown root: ${id}`);
  return row;
}

function accidentalString(alteration: number): string {
  if (alteration === 0) return '';
  if (alteration === 1) return '#';
  if (alteration === -1) return 'b';
  if (alteration === 2) return '##';
  if (alteration === -2) return 'bb';
  if (alteration > 2) return '#'.repeat(alteration);
  return 'b'.repeat(-alteration);
}

function pretty(note: string): string {
  return PRETTY[note] ?? note.replace(/#/g, '♯').replace(/b/g, '♭');
}

/** Spell a scale degree from root letter to target pitch class. */
export function spellDegree(
  rootLetter: Letter,
  preferFlats: boolean,
  degreeNumber: number,
  targetPc: number,
): string {
  if (degreeNumber <= 0) {
    return preferFlats ? FLAT_PC[targetPc]! : SHARP_PC[targetPc]!;
  }
  const letterIndex = LETTERS.indexOf(rootLetter);
  const degreeIndex = (degreeNumber - 1) % 7;
  const letter = LETTERS[(letterIndex + degreeIndex) % 7]!;
  const naturalPc = NATURAL_PC[letter];
  let alteration = targetPc - naturalPc;
  while (alteration > 6) alteration -= 12;
  while (alteration < -6) alteration += 12;

  if (alteration <= -3 || alteration >= 3) {
    return preferFlats ? FLAT_PC[targetPc]! : SHARP_PC[targetPc]!;
  }
  return `${letter}${accidentalString(alteration)}`;
}

function functionName(degreeNumber: number, index: number): string {
  if (degreeNumber <= 0) return `Tone ${index + 1}`;
  const map: Record<number, string> = {
    1: 'Tonic',
    2: 'Supertonic',
    3: 'Mediant',
    4: 'Subdominant',
    5: 'Dominant',
    6: 'Submediant',
    7: 'Leading tone / subtonic',
  };
  return map[degreeNumber] ?? `Degree ${degreeNumber}`;
}

function offsetsFromSteps(steps: readonly number[]): number[] {
  const out = [0];
  let acc = 0;
  for (let i = 0; i < steps.length - 1; i++) {
    acc += steps[i]!;
    out.push(mod12(acc));
  }
  return out;
}

function resolvePattern(
  scaleId: MusicScaleInput['scaleId'],
  variation: ScaleVariation,
): {
  steps: readonly number[];
  degrees: readonly number[];
  intervalWords: string;
} {
  const def = getScaleDef(scaleId);
  if (
    variation === 'descending' &&
    scaleId === 'melodic-minor' &&
    def.descendingSteps &&
    def.descendingDegrees
  ) {
    return {
      steps: def.descendingSteps,
      degrees: def.descendingDegrees,
      intervalWords:
        def.descendingIntervalWords ?? def.intervalWords,
    };
  }
  return {
    steps: def.steps,
    degrees: def.degrees,
    intervalWords: def.intervalWords,
  };
}

export function calculateMusicScale(input: MusicScaleInput): MusicScaleResult {
  const root = getRoot(input.root);
  const def = getScaleDef(input.scaleId);
  const variation =
    def.variations.includes(input.variation)
      ? input.variation
      : def.variations[0]!;

  const pattern = resolvePattern(input.scaleId, variation);
  const offsets = offsetsFromSteps(pattern.steps);

  // Prefer flats for flat-leaning roots; also for scales that commonly use flats
  let preferFlats = root.preferFlats;
  if (root.id === 'Cs' && preferFlats === false) {
    // sharp spelling of C♯ root → spell with sharps
    preferFlats = false;
  }

  const rootLetter = root.letter;
  const rootPc = root.pitchClass;

  const seenDegree = new Map<number, number>();
  const tones: ScaleTone[] = offsets.map((off, i) => {
    const targetPc = mod12(rootPc + off);
    const degreeNumber = pattern.degrees[i] ?? 0;
    // Blues chromatic passing tones: duplicate degree → chromatic spell
    const seen = seenDegree.get(degreeNumber) ?? 0;
    seenDegree.set(degreeNumber, seen + 1);
    let note: string;
    if (degreeNumber <= 0 || seen > 0) {
      note = preferFlats ? FLAT_PC[targetPc]! : SHARP_PC[targetPc]!;
      if (seen > 0 && degreeNumber > 0) {
        // keep chromatic for blue note
        note = preferFlats ? FLAT_PC[targetPc]! : SHARP_PC[targetPc]!;
      }
    } else {
      note = spellDegree(rootLetter, preferFlats, degreeNumber, targetPc);
    }

    // Root note: exact root spelling
    if (i === 0) {
      note = `${root.letter}${accidentalString(root.accidental)}`;
    }

    const degreeLabel =
      degreeNumber <= 0
        ? String(i + 1)
        : seen > 0
          ? `${degreeNumber}♯/♭`
          : String(degreeNumber);

    return {
      degree: degreeLabel,
      degreeNumber: degreeNumber <= 0 ? i + 1 : degreeNumber,
      note,
      notePretty: pretty(note),
      pitchClass: targetPc,
      semitones: off,
      functionName: functionName(degreeNumber, i),
    };
  });

  let ordered = tones;
  if (variation === 'descending' && tones.length > 1) {
    // Classical descending listing: tonic, then remaining tones high→low
    ordered = [tones[0]!, ...tones.slice(1).reverse()];
  }

  const notes = ordered.map((t) => t.note);
  const notesPretty = ordered.map((t) => t.notePretty);
  const formulaDegrees = pattern.degrees
    .map((d, i) => (d <= 0 ? String(i + 1) : String(d)))
    .join(' – ');

  const scaleName = `${pretty(`${root.letter}${accidentalString(root.accidental)}`)} ${def.name}`;
  const interpretation = `${scaleName} (${variation}): ${notesPretty.join(' – ')}. Pattern ${pattern.intervalWords}. ${def.family} family · ${tones.length} notes.`;

  return {
    scaleName,
    rootLabel: root.label,
    family: def.family,
    notes,
    notesPretty,
    notesJoined: notes.join(' – '),
    notesPrettyJoined: notesPretty.join(' – '),
    formulaDegrees,
    intervalPattern: pattern.intervalWords,
    stepPattern: pattern.steps,
    semitoneOffsets: offsets,
    semitoneJoined: offsets.join(' – '),
    toneCount: tones.length,
    tones: ordered,
    variation,
    display: input.display,
    interpretation,
    summaryText: [
      scaleName,
      `Notes: ${notesPretty.join(' – ')}`,
      `Formula: ${formulaDegrees}`,
      `Intervals: ${pattern.intervalWords}`,
      `Semitones: ${offsets.join(' – ')}`,
    ].join('\n'),
    pitchClasses: tones.map((t) => t.pitchClass),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: MusicScaleResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}`;
}

export function defaultVariationForScale(
  scaleId: MusicScaleInput['scaleId'],
): ScaleVariation {
  const vars = getScaleDef(scaleId).variations;
  return vars.includes('ascending') ? 'ascending' : vars[0]!;
}
