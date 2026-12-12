import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildVigenereSquare,
  generateVigenereResult,
  normalizeKey,
  vigenereTransform,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';
import { evaluateVigenere } from './validation';
import { createEmptyInput } from './types';

describe('Vigenère encode/decode fixtures', () => {
  it('TEST 1 — HELLO / KEY / Encode → RIJVS', () => {
    assert.equal(
      vigenereTransform('HELLO', normalizeKey('KEY'), 'encode').output,
      'RIJVS'
    );
  });

  it('TEST 2 — RIJVS / KEY / Decode → HELLO', () => {
    assert.equal(
      vigenereTransform('RIJVS', normalizeKey('KEY'), 'decode').output,
      'HELLO'
    );
  });

  it('TEST 3 — ATTACKATDAWN / LEMON → LXFOPVEFRNHR', () => {
    assert.equal(
      vigenereTransform('ATTACKATDAWN', normalizeKey('LEMON'), 'encode')
        .output,
      'LXFOPVEFRNHR'
    );
  });

  it('TEST 4 — LXFOPVEFRNHR / LEMON → ATTACKATDAWN', () => {
    assert.equal(
      vigenereTransform('LXFOPVEFRNHR', normalizeKey('LEMON'), 'decode')
        .output,
      'ATTACKATDAWN'
    );
  });

  it('TEST 5 — Hello, World! preserves punctuation and case', () => {
    const { output } = vigenereTransform(
      'Hello, World!',
      normalizeKey('KEY'),
      'encode'
    );
    assert.equal(output[5], ',');
    assert.equal(output[6], ' ');
    assert.equal(output.at(-1), '!');
    assert.ok(/[A-Z]/.test(output[0]!));
    assert.ok(/[a-z]/.test(output[1]!));
    const round = vigenereTransform(
      output,
      normalizeKey('KEY'),
      'decode'
    ).output;
    assert.equal(round, 'Hello, World!');
  });

  it('TEST 9 — key A leaves letters unchanged', () => {
    assert.equal(
      vigenereTransform('Hello!', normalizeKey('A'), 'encode').output,
      'Hello!'
    );
  });

  it('TEST 11 — numbers and punctuation unchanged', () => {
    assert.equal(
      vigenereTransform('A1-B2', normalizeKey('B'), 'encode').output,
      'B1-C2'
    );
  });

  it('key advances only on letters', () => {
    // H uses K, space skips, E uses E → R + space + I
    assert.equal(
      vigenereTransform('H E', normalizeKey('KEY'), 'encode').output,
      'R I'
    );
  });

  it('round-trip long text', () => {
    const msg =
      'The quick brown fox jumps over 13 lazy dogs!!!';
    const key = normalizeKey('OmegaKey');
    const enc = vigenereTransform(msg, key, 'encode').output;
    const dec = vigenereTransform(enc, key, 'decode').output;
    assert.equal(dec, msg);
  });
});

describe('validation + square', () => {
  it('TEST 6 — empty plaintext → null result', () => {
    const { result } = evaluateVigenere({
      ...createEmptyInput(),
      key: 'KEY',
    });
    assert.equal(result, null);
  });

  it('TEST 7 — empty key with text → error', () => {
    const { errors, result } = evaluateVigenere({
      text: 'HELLO',
      key: '',
      mode: 'encode',
    });
    assert.ok(errors.key);
    assert.equal(result, null);
  });

  it('TEST 8 — key with no letters → error', () => {
    const { errors, result } = evaluateVigenere({
      text: 'HELLO',
      key: '123!',
      mode: 'encode',
    });
    assert.ok(errors.key);
    assert.equal(result, null);
  });

  it('Vigenère square is correct Caesar rows', () => {
    const square = buildVigenereSquare();
    assert.equal(square.length, 26);
    assert.equal(square[0]![0], 'A');
    assert.equal(square[0]![25], 'Z');
    assert.equal(square[1]![0], 'B');
    assert.equal(square[7]![10], 'R'); // H row + K col = R
  });
});

describe('WORKED_EXAMPLE', () => {
  it('matches engine output', () => {
    const { text, key, mode } = WORKED_EXAMPLE.inputs;
    const r = generateVigenereResult(text, normalizeKey(key), mode);
    assert.equal(r.output, WORKED_EXAMPLE.outputs.output);
    assert.equal(r.mode, WORKED_EXAMPLE.outputs.mode);
    assert.equal(r.keyNormalized, WORKED_EXAMPLE.outputs.keyNormalized);
    assert.equal(r.lettersTransformed, WORKED_EXAMPLE.outputs.lettersTransformed);
  });
});
