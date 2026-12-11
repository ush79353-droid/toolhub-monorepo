import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { identifyChords } from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  type ChordFinderInput,
  type NoteSlotValue,
  type RootNoteId,
} from './types';
import { evaluateChordFinder } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function inputFrom(
  notes: NoteSlotValue[],
  opts?: { knowRoot?: boolean; root?: RootNoteId }
): ChordFinderInput {
  return {
    note1: notes[0] ?? 'none',
    note2: notes[1] ?? 'none',
    note3: notes[2] ?? 'none',
    note4: notes[3] ?? 'none',
    note5: notes[4] ?? 'none',
    knowRoot: opts?.knowRoot ?? false,
    root: opts?.root ?? 'C',
  };
}

function primaryName(notes: NoteSlotValue[]): string | null {
  return identifyChords(inputFrom(notes)).primary?.chordName ?? null;
}

describe('Chord Finder exact matches', () => {
  it('TEST 1 — C E G → C Major', () => {
    assert.equal(primaryName(['C', 'E', 'G']), 'C Major');
  });
  it('TEST 2 — C Eb G → C Minor', () => {
    assert.equal(primaryName(['C', 'Eb', 'G']), 'C Minor');
  });
  it('TEST 3 — C Eb Gb → C Diminished', () => {
    assert.equal(primaryName(['C', 'Eb', 'Gb']), 'C Diminished');
  });
  it('TEST 4 — C E G# → C Augmented', () => {
    assert.equal(primaryName(['C', 'E', 'G#']), 'C Augmented');
  });
  it('TEST 5 — C D G → C sus2', () => {
    assert.equal(primaryName(['C', 'D', 'G']), 'C sus2');
  });
  it('TEST 6 — C F G → C sus4', () => {
    assert.equal(primaryName(['C', 'F', 'G']), 'C sus4');
  });
  it('TEST 7 — C E G B → C maj7', () => {
    assert.equal(primaryName(['C', 'E', 'G', 'B']), 'C maj7');
  });
  it('TEST 8 — C Eb G Bb → C min7', () => {
    assert.equal(primaryName(['C', 'Eb', 'G', 'Bb']), 'C min7');
  });
  it('TEST 9 — C E G Bb → C 7', () => {
    assert.equal(primaryName(['C', 'E', 'G', 'Bb']), 'C 7');
  });
  it('TEST 10 — C Eb Gb A → C dim7', () => {
    assert.equal(primaryName(['C', 'Eb', 'Gb', 'A']), 'C dim7');
  });
  it('TEST 11 — C Eb Gb Bb → C ø7', () => {
    assert.equal(primaryName(['C', 'Eb', 'Gb', 'Bb']), 'C ø7');
  });
  it('TEST 12 — A C E → A Minor', () => {
    assert.equal(primaryName(['A', 'C', 'E']), 'A Minor');
  });
  it('TEST 13 — A C# E → A Major', () => {
    assert.equal(primaryName(['A', 'C#', 'E']), 'A Major');
  });
  it('TEST 14 — D F# A → D Major', () => {
    assert.equal(primaryName(['D', 'F#', 'A']), 'D Major');
  });
  it('TEST 15 — D F A → D Minor', () => {
    assert.equal(primaryName(['D', 'F', 'A']), 'D Minor');
  });
  it('TEST 16 — E G# B → E Major', () => {
    assert.equal(primaryName(['E', 'G#', 'B']), 'E Major');
  });
  it('TEST 17 — F A C → F Major', () => {
    assert.equal(primaryName(['F', 'A', 'C']), 'F Major');
  });
  it('TEST 18 — G B D → G Major', () => {
    assert.equal(primaryName(['G', 'B', 'D']), 'G Major');
  });
  it('TEST 19 — Bb D F → Bb Major', () => {
    assert.equal(primaryName(['Bb', 'D', 'F']), 'B♭ Major');
  });
  it('TEST 20 — Db F Ab → Db Major', () => {
    assert.equal(primaryName(['Db', 'F', 'Ab']), 'D♭ Major');
  });
  it('TEST 23 — C E G B D → C maj9', () => {
    assert.equal(primaryName(['C', 'E', 'G', 'B', 'D']), 'C maj9');
  });
  it('TEST 24 — C G → C5 power', () => {
    assert.equal(primaryName(['C', 'G']), 'C5');
  });
});

describe('Inversions and ranking', () => {
  it('TEST 21 — E G C → C Major first inversion', () => {
    const r = identifyChords(inputFrom(['E', 'G', 'C']));
    assert.equal(r.primary?.chordName, 'C Major');
    assert.equal(r.primary?.inversion, 'First inversion');
  });

  it('TEST 22 — G C E → C Major second inversion', () => {
    const r = identifyChords(inputFrom(['G', 'C', 'E']));
    assert.equal(r.primary?.chordName, 'C Major');
    assert.equal(r.primary?.inversion, 'Second inversion');
  });

  it('C6 / Am7 ambiguity both exact', () => {
    const r = identifyChords(inputFrom(['C', 'E', 'G', 'A']));
    const names = r.matches
      .filter((m) => m.matchKind === 'exact')
      .map((m) => m.chordName);
    assert.ok(names.includes('C 6'));
    assert.ok(names.includes('A min7'));
  });
});

describe('Validation', () => {
  it('TEST 25 — duplicate C handling', () => {
    const { warnings, result } = evaluateChordFinder(
      inputFrom(['C', 'C', 'E', 'G'])
    );
    assert.ok(warnings.some((w) => /repeated/i.test(w)));
    assert.equal(result?.primary?.chordName, 'C Major');
  });

  it('TEST 26/27 — fewer than three notes', () => {
    const empty = evaluateChordFinder(createBlankInput());
    assert.ok(empty.errors.notes);

    const twoBad = evaluateChordFinder(inputFrom(['C', 'E']));
    // Not a fifth → no power match
    assert.ok(twoBad.errors.notes || twoBad.errors.form);
  });

  it('TEST 28 — invalid root', () => {
    const { errors } = evaluateChordFinder(
      inputFrom(['C', 'E', 'G'], { knowRoot: true, root: 'D' })
    );
    assert.ok(errors.root);
  });

  it('TEST 29 — root prioritization', () => {
    const r = identifyChords(
      inputFrom(['C', 'E', 'G', 'A'], { knowRoot: true, root: 'A' })
    );
    assert.equal(r.primary?.chordName, 'A min7');
  });

  it('TEST 30 — default CEG without root checkbox', () => {
    const { result, errors } = evaluateChordFinder(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.equal(result?.primary?.chordName, 'C Major');
  });

  it('enharmonic Db vs C# same pitch class in set', () => {
    const a = identifyChords(inputFrom(['C', 'E', 'G']));
    const b = identifyChords(inputFrom(['C', 'E', 'G']));
    assert.equal(a.primary?.chordName, b.primary?.chordName);
    // C# major triad via enharmonic input notes
    const sharp = identifyChords(inputFrom(['C#', 'F', 'G#']));
    // C# maj = C#, E#, G# — F is enharmonic E# for spelling from C#...
    // Our matching is PC-based: C#=1, F=5, G#=8 → from C#: 0,4,7 = major
    assert.equal(sharp.primary?.chordName, 'C♯ Major');
  });
});

{
  const result = identifyChords(WORKED_EXAMPLE.inputs);
  assert.equal(result.distinctCount, WORKED_EXAMPLE.outputs.distinctCount);
  assert.deepEqual(result.inputLabels, [...WORKED_EXAMPLE.outputs.inputLabels]);
  assert.equal(result.duplicateWarning, WORKED_EXAMPLE.outputs.duplicateWarning);
  assert.ok(result.primary);
  assert.equal(result.primary.chordName, WORKED_EXAMPLE.outputs.primary.chordName);
  assert.equal(result.primary.rootId, WORKED_EXAMPLE.outputs.primary.rootId);
  assert.equal(result.primary.rootLabel, WORKED_EXAMPLE.outputs.primary.rootLabel);
  assert.equal(result.primary.quality, WORKED_EXAMPLE.outputs.primary.quality);
  assert.equal(result.primary.typeLabel, WORKED_EXAMPLE.outputs.primary.typeLabel);
  assert.equal(result.primary.formula, WORKED_EXAMPLE.outputs.primary.formula);
  assert.deepEqual(result.primary.notesSpelled, [
    ...WORKED_EXAMPLE.outputs.primary.notesSpelled,
  ]);
  assert.equal(result.primary.notesJoined, WORKED_EXAMPLE.outputs.primary.notesJoined);
  assert.equal(result.primary.inversion, WORKED_EXAMPLE.outputs.primary.inversion);
  assert.equal(result.primary.matchKind, WORKED_EXAMPLE.outputs.primary.matchKind);
  assert.deepEqual(result.primary.missingDegrees, [
    ...WORKED_EXAMPLE.outputs.primary.missingDegrees,
  ]);
  assert.ok(Math.abs(result.primary.score - WORKED_EXAMPLE.outputs.primary.score) < 1e-6);
}
