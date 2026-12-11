import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildChordTones,
  calculateChord,
  chordInKey,
  mod12,
} from './calculation';
import { CHORD_TYPES } from './chord-types';
import { createEmptyInput, type ChordTypeId, type RootNoteId } from './types';
import { evaluateChord } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function notes(root: RootNoteId, type: ChordTypeId): string[] {
  return buildChordTones(root, type).map((t) => t.note);
}

describe('Chord fixtures', () => {
  it('TEST 1 — C Major = C, E, G', () => {
    assert.deepEqual(notes('C', 'maj'), ['C', 'E', 'G']);
  });
  it('TEST 2 — C Minor = C, Eb, G', () => {
    assert.deepEqual(notes('C', 'min'), ['C', 'Eb', 'G']);
  });
  it('TEST 3 — C Diminished = C, Eb, Gb', () => {
    assert.deepEqual(notes('C', 'dim'), ['C', 'Eb', 'Gb']);
  });
  it('TEST 4 — C Augmented = C, E, G#', () => {
    assert.deepEqual(notes('C', 'aug'), ['C', 'E', 'G#']);
  });
  it('TEST 5 — C Sus2 = C, D, G', () => {
    assert.deepEqual(notes('C', 'sus2'), ['C', 'D', 'G']);
  });
  it('TEST 6 — C Sus4 = C, F, G', () => {
    assert.deepEqual(notes('C', 'sus4'), ['C', 'F', 'G']);
  });
  it('TEST 7 — C Major 7 = C, E, G, B', () => {
    assert.deepEqual(notes('C', 'maj7'), ['C', 'E', 'G', 'B']);
  });
  it('TEST 8 — C Minor 7 = C, Eb, G, Bb', () => {
    assert.deepEqual(notes('C', 'min7'), ['C', 'Eb', 'G', 'Bb']);
  });
  it('TEST 9 — C Dominant 7 = C, E, G, Bb', () => {
    assert.deepEqual(notes('C', 'dom7'), ['C', 'E', 'G', 'Bb']);
  });
  it('TEST 10 — C Diminished 7 = C, Eb, Gb, A', () => {
    assert.deepEqual(notes('C', 'dim7'), ['C', 'Eb', 'Gb', 'A']);
  });
  it('TEST 11 — A Major = A, C#, E', () => {
    assert.deepEqual(notes('A', 'maj'), ['A', 'C#', 'E']);
  });
  it('TEST 12 — A Minor = A, C, E', () => {
    assert.deepEqual(notes('A', 'min'), ['A', 'C', 'E']);
  });
  it('TEST 13 — D Major = D, F#, A', () => {
    assert.deepEqual(notes('D', 'maj'), ['D', 'F#', 'A']);
  });
  it('TEST 14 — D Minor = D, F, A', () => {
    assert.deepEqual(notes('D', 'min'), ['D', 'F', 'A']);
  });
  it('TEST 15 — E Major = E, G#, B', () => {
    assert.deepEqual(notes('E', 'maj'), ['E', 'G#', 'B']);
  });
  it('TEST 16 — F Major = F, A, C', () => {
    assert.deepEqual(notes('F', 'maj'), ['F', 'A', 'C']);
  });
  it('TEST 17 — G Major = G, B, D', () => {
    assert.deepEqual(notes('G', 'maj'), ['G', 'B', 'D']);
  });
  it('TEST 18 — Bb Major = Bb, D, F', () => {
    assert.deepEqual(notes('Bb', 'maj'), ['Bb', 'D', 'F']);
  });
  it('TEST 19 — Db Major = Db, F, Ab', () => {
    assert.deepEqual(notes('Db', 'maj'), ['Db', 'F', 'Ab']);
  });
  it('TEST 20 — F# Major = F#, A#, C#', () => {
    assert.deepEqual(notes('F#', 'maj'), ['F#', 'A#', 'C#']);
  });
  it('TEST 21 — C Add9 = C, E, G, D', () => {
    assert.deepEqual(notes('C', 'add9'), ['C', 'E', 'G', 'D']);
  });
  it('TEST 22 — C Power = C, G', () => {
    assert.deepEqual(notes('C', 'power'), ['C', 'G']);
  });
  it('TEST 23 — C Major 9 = C, E, G, B, D', () => {
    assert.deepEqual(notes('C', 'maj9'), ['C', 'E', 'G', 'B', 'D']);
  });
});

describe('Root / type updates and spelling', () => {
  it('TEST 24 — changing root updates notes', () => {
    assert.deepEqual(notes('C', 'maj'), ['C', 'E', 'G']);
    assert.deepEqual(notes('G', 'maj'), ['G', 'B', 'D']);
  });

  it('TEST 25 — changing type updates formula', () => {
    const maj = calculateChord({ root: 'C', chordType: 'maj', key: 'none' });
    const min = calculateChord({ root: 'C', chordType: 'min', key: 'none' });
    assert.equal(maj.formula, '1, 3, 5');
    assert.equal(min.formula, '1, b3, 5');
    assert.notDeepEqual(maj.notes, min.notes);
  });

  it('TEST 26 — flat and sharp roots work', () => {
    assert.deepEqual(notes('Eb', 'maj'), ['Eb', 'G', 'Bb']);
    assert.deepEqual(notes('C#', 'min'), ['C#', 'E', 'G#']);
  });

  it('every chord type yields finite spelled notes from C', () => {
    for (const def of CHORD_TYPES) {
      const tones = buildChordTones('C', def.id);
      assert.ok(tones.length >= 2, def.id);
      for (const tone of tones) {
        assert.ok(tone.note.length > 0, `${def.id} empty note`);
        assert.ok(Number.isFinite(tone.pitchClass));
        assert.equal(tone.pitchClass, mod12(tone.semitones));
      }
    }
  });

  it('Bb minor and C# minor spelling', () => {
    assert.deepEqual(notes('Bb', 'min'), ['Bb', 'Db', 'F']);
    assert.deepEqual(notes('C#', 'min'), ['C#', 'E', 'G#']);
  });
});

describe('evaluateChord / key membership', () => {
  it('default C major evaluates', () => {
    const { result, errors } = evaluateChord(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result!.notesJoined, 'C, E, G');
  });

  it('C major is in C major key', () => {
    assert.equal(
      chordInKey(
        calculateChord({ root: 'C', chordType: 'maj', key: 'C' }).pitchClasses,
        'C'
      ),
      true
    );
  });

  it('C major is not fully in C minor key', () => {
    // E natural is outside C natural minor (Eb)
    assert.equal(
      chordInKey(
        calculateChord({ root: 'C', chordType: 'maj', key: 'Cm' }).pitchClasses,
        'Cm'
      ),
      false
    );
  });
});

{
  const result = calculateChord(WORKED_EXAMPLE.inputs);
  assert.equal(result.chordName, WORKED_EXAMPLE.outputs.chordName);
  assert.equal(result.rootLabel, WORKED_EXAMPLE.outputs.rootLabel);
  assert.equal(result.typeLabel, WORKED_EXAMPLE.outputs.typeLabel);
  assert.deepEqual(result.notes, [...WORKED_EXAMPLE.outputs.notes]);
  assert.equal(result.notesJoined, WORKED_EXAMPLE.outputs.notesJoined);
  assert.equal(result.formula, WORKED_EXAMPLE.outputs.formula);
  assert.deepEqual(result.intervals, [...WORKED_EXAMPLE.outputs.intervals]);
  assert.equal(result.intervalsJoined, WORKED_EXAMPLE.outputs.intervalsJoined);
  assert.deepEqual(result.pitchClasses, [...WORKED_EXAMPLE.outputs.pitchClasses]);
  assert.equal(result.inSelectedKey, WORKED_EXAMPLE.outputs.inSelectedKey);
  assert.equal(result.keyLabel, WORKED_EXAMPLE.outputs.keyLabel);
}
