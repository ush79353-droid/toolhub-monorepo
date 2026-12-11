import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertA0Z25,
  convertA1Z26,
  convertASCII,
  convertBinaryASCII,
  convertHexASCII,
  convertNumbersToLetters,
  convertPeriodicTable,
  convertReverseAlphabet,
  convertTelephoneKeypad,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateNumbersToLetters } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('numbers to letters', () => {
  it('TEST 1 — A1Z26 1 2 3', () => {
    const r = convertA1Z26('1 2 3', 'none', 'upper');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'ABC');
  });

  it('TEST 2 — A1Z26 HELLO', () => {
    const r = convertA1Z26('8 5 12 12 15', 'none', 'upper');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'HELLO');
  });

  it('TEST 3 — A0Z25', () => {
    const r = convertA0Z25('0 1 2 3 4', 'none', 'upper');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'ABCDE');
  });

  it('TEST 4 — reverse alphabet', () => {
    const r = convertReverseAlphabet('1 2 3', 'none', 'upper');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'ZYX');
  });

  it('TEST 5 — ASCII', () => {
    const r = convertASCII('72 101 108 108 111', 'as-is');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hello');
  });

  it('TEST 6 — Hex ASCII', () => {
    const r = convertHexASCII('48 65 6C 6C 6F', 'as-is');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hello');
  });

  it('TEST 7 — Binary ASCII', () => {
    const r = convertBinaryASCII(
      '01001000 01100101 01101100 01101100 01101111',
      'as-is'
    );
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hello');
  });

  it('TEST 8 — T9 ambiguous sets', () => {
    const r = convertTelephoneKeypad('43556', 'upper');
    assert.ok(!('error' in r));
    assert.match(r.text, /\[GHI\]\[DEF\]\[JKL\]\[JKL\]\[MNO\]/);
    assert.match(r.text, /combinations/i);
    assert.ok(!r.text.includes('HELLO') || r.text.includes('['));
  });

  it('TEST 9 — periodic table', () => {
    const r = convertPeriodicTable('1 6 8', 'space', 'as-is');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'H C O');
  });

  it('TEST 10 — invalid A1Z26', () => {
    const r = convertA1Z26('27', 'none', 'upper');
    assert.ok('error' in r);
  });

  it('TEST 10b — invalid binary', () => {
    const r = convertBinaryASCII('0100', 'as-is');
    assert.ok('error' in r);
  });

  it('custom separator hyphen', () => {
    const r = convertA1Z26('8 5 12 12 15', 'hyphen', 'upper');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'H-E-L-L-O');
  });

  it('ZARK / Omega ASCII', () => {
    const z = convertA1Z26('26 1 18 11', 'none', 'upper');
    assert.ok(!('error' in z));
    assert.equal(z.text, 'ZARK');
    const o = convertASCII('79 109 101 103 97', 'as-is');
    assert.ok(!('error' in o));
    assert.equal(o.text, 'Omega');
  });

  it('empty evaluate', () => {
    const { result } = evaluateNumbersToLetters(createEmptyInput());
    assert.equal(result, null);
  });

  it('convertNumbersToLetters orchestrator', () => {
    const r = convertNumbersToLetters('1 2 3', 'a1z26', 'lower', 'none');
    assert.ok(!('error' in r));
    assert.equal(r.output, 'abc');
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = convertA1Z26(
      WORKED_EXAMPLE.inputs.numbers,
      WORKED_EXAMPLE.inputs.separator,
      WORKED_EXAMPLE.inputs.letterCase,
    );
    assert.ok(!('error' in r));
    assert.equal(r.text, WORKED_EXAMPLE.outputs.text);
  });
});
