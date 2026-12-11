import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertHexToText,
  decodeHexExample,
  hexPairToDecimal,
  normalizeHexInput,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateHexToText } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('hex to text core', () => {
  it('TEST 1 — Hi', () => {
    const r = convertHexToText('48 69', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hi');
  });

  it('TEST 2 — Hello', () => {
    const r = convertHexToText('48 65 6C 6C 6F', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hello');
  });

  it('TEST 3 — Hello World', () => {
    const r = convertHexToText('48 65 6C 6C 6F 20 57 6F 72 6C 64', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hello World');
  });

  it('TEST 4 — Numbers', () => {
    const r = convertHexToText('31 32 33 34 35', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, '12345');
  });

  it('TEST 5 — Special characters', () => {
    const r = convertHexToText('21 40 23 24 25', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, '!@#$%');
  });

  it('TEST 6 — Unicode emoji', () => {
    const r = convertHexToText('F0 9F 98 80', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, '😀');
  });

  it('TEST 7 — Line break', () => {
    const r = convertHexToText('48 69 0A 54 68 65 72 65', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hi\nThere');
  });

  it('TEST 8 — Uppercase hex', () => {
    const r = convertHexToText('4869', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hi');
  });

  it('TEST 9 — Lowercase hex', () => {
    const r = convertHexToText('4869', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hi');
    const lower = convertHexToText('4869'.toLowerCase(), 'utf-8');
    assert.ok(!('error' in lower));
    assert.equal(lower.text, 'Hi');
  });

  it('TEST 10 — Spaces', () => {
    const r = convertHexToText('48 65 6C 6C 6F', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hello');
  });

  it('TEST 11 — Invalid character', () => {
    const r = convertHexToText('48 GG 6C', 'utf-8');
    assert.ok('error' in r);
  });

  it('TEST 12 — Odd-length hex', () => {
    const r = convertHexToText('486', 'utf-8');
    assert.ok('error' in r);
    assert.match(r.error, /two hexadecimal characters/i);
  });

  it('TEST 13 — Empty → evaluate null', () => {
    const { result } = evaluateHexToText(createEmptyInput());
    assert.equal(result, null);
  });

  it('TEST 14 — Encoding change Latin-1', () => {
    const r = convertHexToText('E9', 'iso-8859-1');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'é');
  });

  it('0x prefix accepted', () => {
    const r = convertHexToText('0x48 0x69', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hi');
  });

  it('UTF-16LE Hi', () => {
    const r = convertHexToText('48 00 69 00', 'utf-16le');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hi');
  });

  it('UTF-16BE Hi', () => {
    const r = convertHexToText('00 48 00 69', 'utf-16be');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hi');
  });

  it('ASCII rejects high byte', () => {
    const r = convertHexToText('C3 A9', 'ascii');
    assert.ok('error' in r);
  });

  it('Malformed UTF-8', () => {
    const r = convertHexToText('C2 20', 'utf-8');
    assert.ok('error' in r);
  });

  it('hexPairToDecimal 48 → 72', () => {
    assert.equal(hexPairToDecimal('48'), 72);
  });

  it('normalize continuous', () => {
    const n = normalizeHexInput('4869');
    assert.ok(!('error' in n));
    assert.deepEqual(n.pairs, ['48', '69']);
  });

  it('FAQ Hi example', () => {
    assert.equal(decodeHexExample('48 69'), 'Hi');
  });
});

const worked = convertHexToText(
  WORKED_EXAMPLE.inputs.hex,
  WORKED_EXAMPLE.inputs.encoding,
);
assert.ok(!('error' in worked));
assert.equal(worked.text, WORKED_EXAMPLE.outputs.text);
assert.deepEqual(worked.pairs, [...WORKED_EXAMPLE.outputs.pairs]);
assert.deepEqual(worked.decimals, [...WORKED_EXAMPLE.outputs.decimals]);
console.log('hex-to-text/calculation.test.ts: ok');
