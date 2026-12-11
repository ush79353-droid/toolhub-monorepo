import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertA1Z26,
  convertASCII,
  convertBinaryASCII,
  convertHexASCII,
  convertLettersToNumbers,
  convertReversedAlphabet,
  convertTelephoneLetters,
  convertZeroBased,
  reverseA1Z26,
  reverseASCII,
  reverseBinaryASCII,
  reverseHexASCII,
  reverseTelephoneNumbers,
  reverseZeroBased,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateLettersToNumbers } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('letters to numbers', () => {
  it('TEST 1 — A1Z26 HELLO', () => {
    assert.equal(convertA1Z26('HELLO', true, 'hyphen'), '8-5-12-12-15');
  });

  it('TEST 2 — zero-based HELLO', () => {
    assert.equal(convertZeroBased('HELLO', true, 'hyphen'), '7-4-11-11-14');
  });

  it('TEST 3 — reversed HELLO', () => {
    assert.equal(
      convertReversedAlphabet('HELLO', true, 'hyphen'),
      '19-22-15-15-12'
    );
  });

  it('TEST 4 — ASCII HI', () => {
    const r = convertASCII('HI', 'space');
    assert.ok(!('error' in r));
    assert.equal(r.output, '72 73');
  });

  it('TEST 5 — Hex HI', () => {
    const r = convertHexASCII('HI', 'space');
    assert.ok(!('error' in r));
    assert.equal(r.output, '48 49');
  });

  it('TEST 6 — Binary HI', () => {
    const r = convertBinaryASCII('HI', 'space');
    assert.ok(!('error' in r));
    assert.equal(r.output, '01001000 01001001');
  });

  it('TEST 7 — T9 HELLO', () => {
    const r = convertTelephoneLetters('HELLO', true, 'hyphen');
    assert.ok(!('error' in r));
    assert.equal(r.output, '4-3-5-5-6');
  });

  it('TEST 8 — lowercase hello A1Z26', () => {
    assert.equal(convertA1Z26('hello', true, 'hyphen'), '8-5-12-12-15');
  });

  it('TEST 9 — HELLO WORLD', () => {
    assert.equal(
      convertA1Z26('HELLO WORLD', true, 'hyphen'),
      '8-5-12-12-15 23-15-18-12-4'
    );
  });

  it('TEST 10 — punctuation pass-through', () => {
    assert.equal(convertA1Z26('HELLO!', true, 'hyphen'), '8-5-12-12-15!');
  });

  it('TEST 11 — reverse A1Z26', () => {
    const r = reverseA1Z26('8-5-12-12-15');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'HELLO');
  });

  it('reverse zero-based', () => {
    const r = reverseZeroBased('7-4-11-11-14');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'HELLO');
  });

  it('reverse ASCII', () => {
    const r = reverseASCII('72 73');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'HI');
  });

  it('reverse hex', () => {
    const r = reverseHexASCII('48 49');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'HI');
  });

  it('reverse binary', () => {
    const r = reverseBinaryASCII('01001000 01001001');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'HI');
  });

  it('T9 reverse ambiguous', () => {
    const r = reverseTelephoneNumbers('4-3-5-5-6');
    assert.ok(!('error' in r));
    assert.match(r.text, /\[GHI\].*\[DEF\]/);
    assert.match(r.note, /ambiguous/i);
  });

  it('TEST 13 — empty', () => {
    const { result } = evaluateLettersToNumbers(createEmptyInput());
    assert.equal(result, null);
  });

  it('CAT A1Z26 FAQ', () => {
    const r = convertLettersToNumbers(
      'CAT',
      'a1z26',
      'letters-to-numbers',
      'hyphen',
      true
    );
    assert.ok(!('error' in r));
    assert.equal(r.output, '3-1-20');
  });

  it('worked example locked to WORKED_EXAMPLE', () => {
    const r = convertLettersToNumbers(
      WORKED_EXAMPLE.inputs.text,
      WORKED_EXAMPLE.inputs.method,
      WORKED_EXAMPLE.inputs.direction,
      WORKED_EXAMPLE.inputs.separator,
      WORKED_EXAMPLE.inputs.preserveSpaces
    );
    assert.ok(!('error' in r));
    assert.equal(r.output, WORKED_EXAMPLE.outputs.output);
  });
});
