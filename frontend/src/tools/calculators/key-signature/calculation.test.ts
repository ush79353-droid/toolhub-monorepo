import assert from 'node:assert/strict';
import { calculateKeySignature, getAccidentals } from './calculation';
import {
  findByFlats,
  findBySharps,
  getKey,
  KEY_SIGNATURES,
  majorKeys,
  minorKeys,
} from './data';
import { FLAT_ORDER, SHARP_ORDER, type KeySignatureInput } from './types';
import { evaluateKeySignature } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function base(partial: Partial<KeySignatureInput> = {}): KeySignatureInput {
  return {
    calcMode: 'from-key',
    keyId: 'C',
    mode: 'major',
    sharpCount: '0',
    flatCount: '0',
    ...partial,
  };
}

// TEST 1 — C major
{
  const r = calculateKeySignature(base({ keyId: 'C', mode: 'major' }));
  assert.equal(r.sharps, 0);
  assert.equal(r.flats, 0);
  assert.equal(r.relativeLabel, 'A minor');
}

// TEST 2 — G major
{
  const r = calculateKeySignature(base({ keyId: 'G', mode: 'major' }));
  assert.equal(r.sharps, 1);
  assert.deepEqual([...r.accidentals], ['F♯']);
  assert.equal(r.relativeLabel, 'E minor');
}

// TEST 3 — D major
{
  const r = calculateKeySignature(base({ keyId: 'D', mode: 'major' }));
  assert.equal(r.sharps, 2);
  assert.deepEqual([...r.accidentals], ['F♯', 'C♯']);
  assert.equal(r.relativeLabel, 'B minor');
}

// TEST 4 — B♭ major
{
  const r = calculateKeySignature(base({ keyId: 'Bb', mode: 'major' }));
  assert.equal(r.flats, 2);
  assert.deepEqual([...r.accidentals], ['B♭', 'E♭']);
  assert.equal(r.relativeLabel, 'G minor');
}

// TEST 5 — E♭ major
{
  const r = calculateKeySignature(base({ keyId: 'Eb', mode: 'major' }));
  assert.equal(r.flats, 3);
  assert.deepEqual([...r.accidentals], ['B♭', 'E♭', 'A♭']);
  assert.equal(r.relativeLabel, 'C minor');
}

// TEST 6 — A minor
{
  const r = calculateKeySignature(base({ keyId: 'Am', mode: 'minor' }));
  assert.equal(r.sharps, 0);
  assert.equal(r.flats, 0);
  assert.equal(r.relativeLabel, 'C major');
}

// TEST 7 — F♯ minor
{
  const r = calculateKeySignature(base({ keyId: 'F#m', mode: 'minor' }));
  assert.equal(r.sharps, 3);
  assert.equal(r.relativeLabel, 'A major');
}

// TEST 8 — Enharmonic equivalents
{
  const cs = calculateKeySignature(
    base({ keyId: 'C#', mode: 'major', calcMode: 'enharmonic' }),
  );
  assert.equal(cs.keyId, 'Db');
  const fs = calculateKeySignature(
    base({ keyId: 'F#', mode: 'major', calcMode: 'enharmonic' }),
  );
  assert.equal(fs.keyId, 'Gb');
  const b = calculateKeySignature(
    base({ keyId: 'B', mode: 'major', calcMode: 'enharmonic' }),
  );
  assert.equal(b.keyId, 'Cb');
}

// TEST 9 — Parallel keys
{
  const c = calculateKeySignature(
    base({ keyId: 'C', mode: 'major', calcMode: 'parallel' }),
  );
  assert.equal(c.keyId, 'Cm');
  assert.equal(c.flats, 3);
  const g = calculateKeySignature(
    base({ keyId: 'G', mode: 'major', calcMode: 'parallel' }),
  );
  assert.equal(g.keyId, 'Gm');
  assert.equal(g.flats, 2);
  const f = calculateKeySignature(
    base({ keyId: 'F', mode: 'major', calcMode: 'parallel' }),
  );
  assert.equal(f.keyId, 'Fm');
  assert.equal(f.flats, 4);
}

// TEST 10 — All 15 major + 15 minor
{
  assert.equal(majorKeys().length, 15);
  assert.equal(minorKeys().length, 15);
  assert.equal(KEY_SIGNATURES.length, 30);
  for (const k of KEY_SIGNATURES) {
    assert.ok(k.sharps >= 0 && k.sharps <= 7);
    assert.ok(k.flats >= 0 && k.flats <= 7);
    assert.ok(!(k.sharps > 0 && k.flats > 0));
    const rel = getKey(k.relativeId);
    assert.equal(rel.sharps, k.sharps);
    assert.equal(rel.flats, k.flats);
    assert.notEqual(rel.mode, k.mode);
  }
}

// Sharp / flat order + counts
{
  assert.deepEqual([...SHARP_ORDER], [
    'F♯',
    'C♯',
    'G♯',
    'D♯',
    'A♯',
    'E♯',
    'B♯',
  ]);
  assert.deepEqual([...FLAT_ORDER], [
    'B♭',
    'E♭',
    'A♭',
    'D♭',
    'G♭',
    'C♭',
    'F♭',
  ]);
  assert.deepEqual([...getAccidentals(7, 0)], [...SHARP_ORDER]);
  assert.deepEqual([...getAccidentals(0, 7)], [...FLAT_ORDER]);
  assert.equal(findBySharps(0, 'major')?.id, 'C');
  assert.equal(findBySharps(7, 'major')?.id, 'C#');
  assert.equal(findByFlats(0, 'major')?.id, 'C');
  assert.equal(findByFlats(7, 'major')?.id, 'Cb');
}

// Identification modes
{
  const sharpId = calculateKeySignature(
    base({ calcMode: 'from-sharps', sharpCount: '2', mode: 'major' }),
  );
  assert.equal(sharpId.keyId, 'D');
  const flatId = calculateKeySignature(
    base({ calcMode: 'from-flats', flatCount: '3', mode: 'minor' }),
  );
  assert.equal(flatId.keyId, 'Cm');
}

// Relative mode
{
  const r = calculateKeySignature(
    base({ keyId: 'C', mode: 'major', calcMode: 'relative' }),
  );
  assert.equal(r.keyId, 'Am');
}

// Invalid counts
{
  const bad = evaluateKeySignature(
    base({ calcMode: 'from-sharps', sharpCount: '9' }),
  );
  assert.equal(bad.result, null);
  assert.ok(bad.errors.sharpCount);
  const badF = evaluateKeySignature(
    base({ calcMode: 'from-flats', flatCount: 'x' }),
  );
  assert.equal(badF.result, null);
  assert.ok(badF.errors.flatCount);
}

{
  const result = calculateKeySignature(WORKED_EXAMPLE.inputs);
  assert.equal(result.keyId, WORKED_EXAMPLE.outputs.keyId);
  assert.equal(result.keyLabel, WORKED_EXAMPLE.outputs.keyLabel);
  assert.equal(result.mode, WORKED_EXAMPLE.outputs.mode);
  assert.equal(result.sharps, WORKED_EXAMPLE.outputs.sharps);
  assert.equal(result.flats, WORKED_EXAMPLE.outputs.flats);
  assert.equal(result.accidentalsJoined, WORKED_EXAMPLE.outputs.accidentalsJoined);
  assert.equal(result.relativeId, WORKED_EXAMPLE.outputs.relativeId);
  assert.equal(result.relativeLabel, WORKED_EXAMPLE.outputs.relativeLabel);
  assert.equal(result.parallelId, WORKED_EXAMPLE.outputs.parallelId);
  assert.equal(result.parallelLabel, WORKED_EXAMPLE.outputs.parallelLabel);
  assert.equal(result.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  assert.equal(result.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('key-signature calculation.test.ts: ok');
