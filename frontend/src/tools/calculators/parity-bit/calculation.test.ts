import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateEvenParity,
  calculateOddParity,
  convertParityBit,
  countSetBits,
  generateParityMessage,
  validateBinaryInput,
  verifyParity,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateParityBit } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('parity bit', () => {
  it('TEST 1 — even, even ones', () => {
    assert.equal(countSetBits('1011001'), 4);
    assert.equal(calculateEvenParity(4), '0');
    assert.equal(generateParityMessage('1011001', '0'), '10110010');
  });

  it('TEST 2 — even, odd ones', () => {
    assert.equal(countSetBits('1011011'), 5);
    assert.equal(calculateEvenParity(5), '1');
    assert.equal(generateParityMessage('1011011', '1'), '10110111');
  });

  it('TEST 3 — odd, even ones', () => {
    assert.equal(calculateOddParity(4), '1');
    assert.equal(generateParityMessage('1011001', '1'), '10110011');
  });

  it('TEST 4 — odd, odd ones', () => {
    assert.equal(calculateOddParity(5), '0');
    assert.equal(generateParityMessage('1011011', '0'), '10110110');
  });

  it('TEST 5 — all zeros', () => {
    assert.equal(calculateEvenParity(0), '0');
    assert.equal(calculateOddParity(0), '1');
  });

  it('TEST 6 — all ones', () => {
    assert.equal(countSetBits('1111111'), 7);
    assert.equal(calculateEvenParity(7), '1');
    assert.equal(calculateOddParity(7), '0');
  });

  it('TEST 7 — valid even verification', () => {
    const v = verifyParity('10110010', 'even');
    assert.equal(v.valid, true);
    assert.equal(v.ones, 4);
  });

  it('TEST 8 — invalid even verification', () => {
    const v = verifyParity('10110011', 'even');
    assert.equal(v.valid, false);
  });

  it('TEST 9 — invalid characters', () => {
    const r = validateBinaryInput('10110201');
    assert.ok('error' in r);
  });

  it('TEST 10 — empty', () => {
    const { result } = evaluateParityBit(createBlankInput());
    assert.equal(result, null);
  });

  it('TEST 11 — whitespace', () => {
    const r = validateBinaryInput(' 1011 001 ');
    assert.ok(!('error' in r));
    assert.equal(r.binary, '1011001');
  });

  it('default generate even', () => {
    const { result, errors } = evaluateParityBit(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.parityBit, '0');
    assert.equal(result.protectedMessage, '10110010');
  });

  it('convertParityBit verify odd valid', () => {
    const r = convertParityBit('verify', 'odd', '10110011');
    assert.equal(r.verifyValid, true);
  });

  it('worked example locks generate even for 1011001', () => {
    const example = convertParityBit(
      WORKED_EXAMPLE.inputs.mode,
      WORKED_EXAMPLE.inputs.parity,
      WORKED_EXAMPLE.inputs.binary,
    );
    assert.equal(example.onesCount, WORKED_EXAMPLE.outputs.onesCount);
    assert.equal(example.parityBit, WORKED_EXAMPLE.outputs.parityBit);
    assert.equal(example.onesWithParity, WORKED_EXAMPLE.outputs.onesWithParity);
    assert.equal(
      example.protectedMessage,
      WORKED_EXAMPLE.outputs.protectedMessage,
    );
    assert.equal(example.verifyValid, WORKED_EXAMPLE.outputs.verifyValid);
    assert.equal(example.verifyStatus, WORKED_EXAMPLE.outputs.verifyStatus);
  });
});
