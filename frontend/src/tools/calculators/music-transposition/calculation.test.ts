import assert from 'node:assert/strict';
import {
  calculateMusicTransposition,
  signedInterval,
  transposeAbsolute,
  transposeNoteIds,
} from './calculation';
import { evaluateMusicTransposition } from './validation';
import {
  createEmptyInput,
  type MusicTranspositionInput,
  type NoteId,
} from './types';
import { WORKED_EXAMPLE } from './worked-example';

function withNotes(
  notes: NoteId[],
  partial: Partial<MusicTranspositionInput> = {},
): MusicTranspositionInput {
  const base = createEmptyInput();
  const filled = [...base.notes];
  notes.forEach((n, i) => {
    filled[i] = n;
  });
  return {
    ...base,
    ...partial,
    noteCount: notes.length,
    notes: filled,
  };
}

// TEST 1 — C up 2
{
  const r = calculateMusicTransposition(
    withNotes(['C'], { intervalSemitones: 2, direction: 'up' }),
  );
  assert.equal(r.transposedJoined, 'D');
}

// TEST 2 — C up 7
{
  const r = calculateMusicTransposition(
    withNotes(['C'], { intervalSemitones: 7, direction: 'up' }),
  );
  assert.equal(r.transposedJoined, 'G');
}

// TEST 3 — C down 2 → B♭
{
  const r = calculateMusicTransposition(
    withNotes(['C'], { intervalSemitones: 2, direction: 'down' }),
  );
  assert.equal(r.transposedJoined, 'B♭');
}

// TEST 4 — B up 1 → C
{
  const r = calculateMusicTransposition(
    withNotes(['B'], { intervalSemitones: 1, direction: 'up' }),
  );
  assert.equal(r.transposedJoined, 'C');
}

// TEST 5 — C down 1 → B
{
  const r = calculateMusicTransposition(
    withNotes(['C'], { intervalSemitones: 1, direction: 'down' }),
  );
  assert.equal(r.transposedJoined, 'B');
}

// TEST 6 — C major → D major scale notes
{
  const scale: NoteId[] = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const r = calculateMusicTransposition(
    withNotes(scale, {
      method: 'key',
      originalKey: 'C',
      targetKey: 'D',
    }),
  );
  assert.equal(r.signedSemitones, 2);
  assert.equal(r.transposedJoined, 'D – E – F♯ – G – A – B – C♯');
}

// TEST 7 — G major → F major
{
  const scale: NoteId[] = ['G', 'A', 'B', 'C', 'D', 'E', 'F#'];
  const r = calculateMusicTransposition(
    withNotes(scale, {
      method: 'key',
      originalKey: 'G',
      targetKey: 'F',
    }),
  );
  assert.equal(r.signedSemitones, -2);
  assert.equal(r.transposedJoined, 'F – G – A – B♭ – C – D – E');
}

// TEST 8 — C E G +2
{
  const r = calculateMusicTransposition(
    withNotes(['C', 'E', 'G'], { intervalSemitones: 2, direction: 'up' }),
  );
  assert.equal(r.transposedJoined, 'D – F♯ – A');
}

// TEST 9 — enharmonic pitch classes
{
  assert.deepEqual(transposeNoteIds(['C#'], 0, false), ['C#']);
  assert.deepEqual(transposeNoteIds(['Db'], 0, true), ['Db']);
}

// TEST 10 — negative modulo
assert.equal(signedInterval('interval', 'down', 5, 'C', 'C'), -5);

// TEST 11 — octave boundaries
{
  const up = transposeAbsolute(11, 4, 1); // B4 + 1
  assert.equal(up.pc, 0);
  assert.equal(up.octave, 5);
  const down = transposeAbsolute(0, 4, -1); // C4 - 1
  assert.equal(down.pc, 11);
  assert.equal(down.octave, 3);
  const r = calculateMusicTransposition({
    ...withNotes(['B'], { intervalSemitones: 1, direction: 'up' }),
    octaves: (() => {
      const o = Array.from({ length: 32 }, () => '');
      o[0] = '4';
      return o;
    })(),
  });
  assert.equal(r.rows[0]!.transposed, 'C5');
}

// TEST 12 — invalid
{
  const bad = evaluateMusicTransposition({
    ...createEmptyInput(),
    notes: createEmptyInput().notes.map(() => 'C' as NoteId),
    noteCount: 1,
    octaves: (() => {
      const o = Array.from({ length: 32 }, () => '');
      o[0] = '99';
      return o;
    })(),
  });
  // '99' fails octave regex
  assert.equal(bad.result, null);
  assert.ok(bad.errors.notes);
}

{
  const example = calculateMusicTransposition(
    withNotes([...WORKED_EXAMPLE.inputs.notes], {
      method: WORKED_EXAMPLE.inputs.method,
      intervalSemitones: WORKED_EXAMPLE.inputs.intervalSemitones,
      direction: WORKED_EXAMPLE.inputs.direction,
      originalKey: WORKED_EXAMPLE.inputs.originalKey,
      targetKey: WORKED_EXAMPLE.inputs.targetKey,
    }),
  );
  assert.equal(example.method, WORKED_EXAMPLE.outputs.method);
  assert.equal(example.direction, WORKED_EXAMPLE.outputs.direction);
  assert.equal(example.signedSemitones, WORKED_EXAMPLE.outputs.signedSemitones);
  assert.equal(example.intervalLabel, WORKED_EXAMPLE.outputs.intervalLabel);
  assert.equal(example.originalJoined, WORKED_EXAMPLE.outputs.originalJoined);
  assert.equal(example.transposedJoined, WORKED_EXAMPLE.outputs.transposedJoined);
}

console.log('music-transposition calculation.test.ts: ok');
