import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateParityBitCount,
  detectAndCorrect,
  encodeHammingCode,
  extractDataBits,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateHamming } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('parity count', () => {
  it('TEST 1 — 4 data bits → 3 parity → 7 total', () => {
    assert.equal(calculateParityBitCount(4), 3);
  });
});

describe('Hamming (7,4)', () => {
  it('TEST 2 — encode 1011 even → 0110011', () => {
    const { encoded } = encodeHammingCode('1011', 'even', false);
    assert.equal(encoded, '0110011');
  });

  it('TEST 3 — no error on 0110011', () => {
    const d = detectAndCorrect('0110011', 'even', false);
    assert.equal(d.syndromeDecimal, 0);
    assert.equal(d.errorDetected, false);
    assert.equal(d.extractedData, '1011');
  });

  it('TEST 4 — flip pos 3 → syndrome 3, correct back', () => {
    const d = detectAndCorrect('0100011', 'even', false);
    assert.equal(d.syndromeBits, '011');
    assert.equal(d.syndromeDecimal, 3);
    assert.equal(d.errorPosition, 3);
    assert.equal(d.corrected, '0110011');
    assert.equal(d.extractedData, '1011');
  });

  it('TEST 5 — odd parity encodes differently', () => {
    const even = encodeHammingCode('1011', 'even', false).encoded;
    const odd = encodeHammingCode('1011', 'odd', false).encoded;
    assert.notEqual(even, odd);
    const d = detectAndCorrect(odd, 'odd', false);
    assert.equal(d.syndromeDecimal, 0);
    assert.equal(d.extractedData, '1011');
  });
});

describe('longer + SECDED', () => {
  it('TEST 9 — 8 data bits needs 4 parity', () => {
    assert.equal(calculateParityBitCount(8), 4);
    const { encoded, r } = encodeHammingCode('10110011', 'even', false);
    assert.equal(r, 4);
    assert.equal(encoded.length, 12);
    assert.equal(extractDataBits(encoded), '10110011');
  });

  it('TEST 10 — SECDED no error / single / double', () => {
    const { encoded } = encodeHammingCode('1011', 'even', true);
    assert.equal(encoded.length, 8);

    const ok = detectAndCorrect(encoded, 'even', true);
    assert.equal(ok.secdedStatus, 'no-error');

    const chars = Array.from(encoded);
    chars[2] = chars[2] === '1' ? '0' : '1'; // flip pos 3
    const single = detectAndCorrect(chars.join(''), 'even', true);
    assert.equal(single.secdedStatus, 'single-corrected');
    assert.equal(single.errorPosition, 3);
    assert.equal(single.corrected, encoded);

    // Flip two bits in body
    const c2 = Array.from(encoded);
    c2[2] = c2[2] === '1' ? '0' : '1';
    c2[4] = c2[4] === '1' ? '0' : '1';
    const dbl = detectAndCorrect(c2.join(''), 'even', true);
    assert.equal(dbl.secdedStatus, 'double-detected');
  });
});

describe('evaluateHamming', () => {
  it('defaults encode 1011', () => {
    const { result, errors } = evaluateHamming(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.encodedCode, '0110011');
  });

  it('TEST 6 — empty data', () => {
    const { result, errors } = evaluateHamming({
      ...createEmptyInput(),
      dataBits: '',
    });
    assert.equal(result, null);
    assert.ok(errors.dataBits);
  });

  it('TEST 7 — invalid chars', () => {
    const { result, errors } = evaluateHamming({
      ...createEmptyInput(),
      dataBits: '10A11',
    });
    assert.equal(result, null);
    assert.ok(errors.dataBits);
  });
});

describe('worked example', () => {
  it('matches engine', () => {
    assert.equal(
      calculateParityBitCount(WORKED_EXAMPLE.inputs.dataBitCount),
      WORKED_EXAMPLE.outputs.parityBitCount,
    );
  });
});
