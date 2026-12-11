import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCheck,
  calculateGenerate,
  countOnes,
  generateOddParityBit,
  insertParityBit,
  isValidOddParity,
} from './calculation';
import { evaluateOddParityBit } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('odd-parity-bit calculation', () => {
  it('brief generate examples (append)', () => {
    assert.equal(generateOddParityBit('1011'), '0');
    assert.equal(insertParityBit('1011', '0', 5), '10110');
    assert.equal(countOnes('10110'), 3);

    assert.equal(generateOddParityBit('1010'), '1');
    assert.equal(insertParityBit('1010', '1', 5), '10101');
    assert.equal(countOnes('10101'), 3);

    assert.equal(generateOddParityBit('110011'), '1');
    assert.equal(insertParityBit('110011', '1', 7), '1100111');

    assert.equal(generateOddParityBit('0000'), '1');
    assert.equal(insertParityBit('0000', '1', 5), '00001');

    assert.equal(generateOddParityBit('1111'), '1');
    assert.equal(insertParityBit('1111', '1', 5), '11111');

    assert.equal(generateOddParityBit('10101'), '0');
    assert.equal(insertParityBit('10101', '0', 6), '101010');
  });

  it('insert at beginning / middle / end', () => {
    assert.equal(insertParityBit('1011', '0', 1), '01011');
    assert.equal(insertParityBit('1011', '0', 3), '10011');
    assert.equal(insertParityBit('1011', '0', 5), '10110');
  });

  it('calculateGenerate appends at length+1', () => {
    const r = calculateGenerate('1011', 5);
    assert.equal(r.parityBit, '0');
    assert.equal(r.finalMessage, '10110');
    assert.equal(r.totalOnes, 3);
    assert.equal(r.isValid, true);
  });

  it('calculateCheck valid / invalid with expected vs actual', () => {
    const ok = calculateCheck('10101', 5);
    assert.equal(ok.isValid, true);
    assert.equal(ok.parityBit, '1');
    assert.equal(ok.expectedParityBit, '1');
    assert.equal(ok.dataBits, '1010');
    assert.match(ok.statusLabel, /Valid/);

    const bad = calculateCheck('10100', 5);
    assert.equal(bad.isValid, false);
    assert.equal(bad.expectedParityBit, '1');
    assert.equal(bad.parityBit, '0');
    assert.match(bad.statusLabel, /Invalid/);
  });

  it('isValidOddParity requires odd ones', () => {
    assert.equal(isValidOddParity('10101'), true);
    assert.equal(isValidOddParity('10100'), false);
  });

  it('validation rejects non-binary and bad positions', () => {
    assert.ok(
      evaluateOddParityBit({
        mode: 'generate',
        message: '10a1',
        position: '',
      }).errors.message
    );
    assert.ok(
      evaluateOddParityBit({
        mode: 'generate',
        message: '1011',
        position: '0',
      }).errors.position
    );
    assert.ok(
      evaluateOddParityBit({
        mode: 'generate',
        message: '1011',
        position: '6',
      }).errors.position
    );
  });

  it('validation generate / check happy path', () => {
    const gen = evaluateOddParityBit({
      mode: 'generate',
      message: ' 1010 ',
      position: '',
    });
    assert.equal(gen.result?.finalMessage, '10101');

    const chk = evaluateOddParityBit({
      mode: 'check',
      message: '10101',
      position: '',
    });
    assert.equal(chk.result?.isValid, true);
  });

  it('preserves leading zeros', () => {
    const r = calculateGenerate('0001', 5);
    assert.equal(r.parityBit, '0');
    assert.equal(r.finalMessage, '00010');
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateGenerate(
      WORKED_EXAMPLE.inputs.message,
      WORKED_EXAMPLE.inputs.position,
    );
    assert.equal(r.parityBit, WORKED_EXAMPLE.outputs.parityBit);
    assert.equal(r.finalMessage, WORKED_EXAMPLE.outputs.finalMessage);
    assert.equal(r.onesCount, WORKED_EXAMPLE.outputs.onesCount);
    assert.equal(r.totalOnes, WORKED_EXAMPLE.outputs.totalOnes);
    assert.equal(r.isValid, WORKED_EXAMPLE.outputs.isValid);
    assert.equal(r.statusLabel, WORKED_EXAMPLE.outputs.statusLabel);
  });
});
