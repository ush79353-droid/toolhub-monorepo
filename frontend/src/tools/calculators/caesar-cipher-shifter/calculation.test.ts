import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCaesarCipher,
  caesarTransform,
  effectiveShift,
  mod,
  normalizeShift,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateCaesarCipher } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('caesar-cipher-shifter', () => {
  it('mod handles negatives', () => {
    assert.equal(mod(-1, 26), 25);
    assert.equal(mod(29, 26), 3);
    assert.equal(mod(26, 26), 0);
  });

  it('HELLO shift 3 encode → KHOOR; decode restores', () => {
    const enc = caesarTransform('HELLO', 'latin-preserve', 3, 'encode');
    assert.equal(enc.output, 'KHOOR');
    const dec = caesarTransform('KHOOR', 'latin-preserve', 3, 'decode');
    assert.equal(dec.output, 'HELLO');
  });

  it('ABC shift 1 → BCD; XYZ shift 3 → ABC', () => {
    assert.equal(
      caesarTransform('ABC', 'latin-preserve', 1, 'encode').output,
      'BCD'
    );
    assert.equal(
      caesarTransform('XYZ', 'latin-preserve', 3, 'encode').output,
      'ABC'
    );
  });

  it('Caesar shift 7 → Jhlzhy', () => {
    assert.equal(
      caesarTransform('Caesar', 'latin-preserve', 7, 'encode').output,
      'Jhlzhy'
    );
  });

  it('preserves spaces, punctuation, numbers, newlines', () => {
    const r = caesarTransform(
      'Hello, World! 123\nNext',
      'latin-preserve',
      3,
      'encode'
    );
    assert.equal(r.output, 'Khoor, Zruog! 123\nQhaw');
  });

  it('shift 26 and 52 are no-ops; 27 ≡ 1; -1 ≡ 25 encode', () => {
    assert.equal(
      caesarTransform('Ab', 'latin-preserve', 26, 'encode').output,
      'Ab'
    );
    assert.equal(
      caesarTransform('Ab', 'latin-preserve', 52, 'encode').output,
      'Ab'
    );
    assert.equal(
      caesarTransform('Ab', 'latin-preserve', 27, 'encode').output,
      'Bc'
    );
    assert.equal(normalizeShift(-1, 26), 25);
    assert.equal(effectiveShift(-1, 26, 'encode'), 25);
    assert.equal(
      caesarTransform('A', 'latin-preserve', -1, 'encode').output,
      'Z'
    );
  });

  it('latin-upper ignores lowercase letters', () => {
    assert.equal(
      caesarTransform('AbC!', 'latin-upper', 1, 'encode').output,
      'BbD!'
    );
  });

  it('latin-lower ignores uppercase letters', () => {
    assert.equal(
      caesarTransform('AbC!', 'latin-lower', 1, 'encode').output,
      'AcC!'
    );
  });

  it('encode then decode restores for many shifts', () => {
    const msg = 'The Quick Brown Fox, 42!';
    for (const k of [0, 1, 3, 7, 25, 26, 29, -3, 100]) {
      const enc = caesarTransform(msg, 'latin-preserve', k, 'encode');
      const dec = caesarTransform(enc.output, 'latin-preserve', k, 'decode');
      assert.equal(dec.output, msg, `failed for shift ${k}`);
    }
  });

  it('default empty HELLO shift 7 encodes', () => {
    const r = calculateCaesarCipher(createEmptyInput());
    assert.equal(r.output, 'OLSSV');
    assert.equal(r.normalizedShift, 7);
  });

  it('validation rejects non-integer shift; blank message ok', () => {
    const bad = evaluateCaesarCipher({
      ...createEmptyInput(),
      shift: '3.5',
    });
    assert.equal(bad.result, null);
    assert.ok(bad.errors.shift);

    const blank = evaluateCaesarCipher(createBlankInput());
    assert.ok(blank.result);
    assert.equal(blank.result!.output, '');
  });
});

{
  const example = caesarTransform(
    WORKED_EXAMPLE.inputs.message,
    WORKED_EXAMPLE.inputs.alphabetId,
    WORKED_EXAMPLE.inputs.shift,
    WORKED_EXAMPLE.inputs.mode,
  );
  assert.equal(example.output, WORKED_EXAMPLE.outputs.output);
  assert.equal(example.lettersShifted, WORKED_EXAMPLE.outputs.lettersShifted);
  assert.equal(example.normalizedShift, WORKED_EXAMPLE.outputs.normalizedShift);
  assert.equal(example.n, WORKED_EXAMPLE.outputs.n);
}
