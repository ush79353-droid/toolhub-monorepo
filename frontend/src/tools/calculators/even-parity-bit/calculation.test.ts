import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCheck,
  calculateGenerate,
  countOnes,
  generateEvenParityBit,
  insertParityBit,
  isValidEvenParity,
} from './calculation';
import { evaluateEvenParityBit } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('even-parity-bit calculation', () => {
  it('generate examples from brief', () => {
    assert.equal(generateEvenParityBit('1010'), '0');
    assert.equal(insertParityBit('1010', '0', 5), '10100');
    assert.equal(countOnes('10100'), 2);

    assert.equal(generateEvenParityBit('1011'), '1');
    assert.equal(insertParityBit('1011', '1', 5), '10111');

    assert.equal(generateEvenParityBit('111'), '1');
    assert.equal(insertParityBit('111', '1', 4), '1111');
  });

  it('insert at beginning / middle / end', () => {
    assert.equal(insertParityBit('1011', '1', 1), '11011');
    assert.equal(insertParityBit('1011', '0', 3), '10011');
    assert.equal(insertParityBit('1011', '1', 5), '10111');
  });

  it('check examples from brief', () => {
    assert.equal(isValidEvenParity('10110'), false); // 3 ones
    assert.equal(isValidEvenParity('101100'), false); // 3 ones
    assert.equal(isValidEvenParity('10101'), false); // 3 ones
    assert.equal(isValidEvenParity('10100'), true); // 2 ones
  });

  it('calculateGenerate appends by default position length+1', () => {
    const r = calculateGenerate('1011', 5);
    assert.equal(r.parityBit, '1');
    assert.equal(r.finalMessage, '10111');
    assert.equal(r.totalOnes, 4);
    assert.equal(r.isValid, true);
  });

  it('calculateCheck valid / invalid', () => {
    const ok = calculateCheck('10100', 5);
    assert.equal(ok.isValid, true);
    assert.equal(ok.parityBit, '0');
    assert.match(ok.statusLabel, /Valid/);

    const bad = calculateCheck('10110', 5);
    assert.equal(bad.isValid, false);
    assert.match(bad.statusLabel, /Invalid/);
  });

  it('FAQ 1001011 → parity 0', () => {
    assert.equal(countOnes('1001011'), 4);
    assert.equal(generateEvenParityBit('1001011'), '0');
  });

  it('worked example 1011010', () => {
    assert.equal(countOnes('1011010'), 4);
    const r = calculateGenerate('1011010', 8);
    assert.equal(r.parityBit, '0');
    assert.equal(r.finalMessage, '10110100');
  });

  it('validation rejects non-binary and bad positions', () => {
    assert.ok(
      evaluateEvenParityBit({
        mode: 'generate',
        message: '10a1',
        position: '',
      }).errors.message
    );
    assert.ok(
      evaluateEvenParityBit({
        mode: 'generate',
        message: '1011',
        position: '0',
      }).errors.position
    );
    assert.ok(
      evaluateEvenParityBit({
        mode: 'generate',
        message: '1011',
        position: '6',
      }).errors.position
    );
    assert.ok(
      evaluateEvenParityBit({
        mode: 'check',
        message: '1011',
        position: '5',
      }).errors.position
    );
  });

  it('validation generate / check happy path', () => {
    const gen = evaluateEvenParityBit({
      mode: 'generate',
      message: ' 1011 ',
      position: '',
    });
    assert.equal(gen.result?.finalMessage, '10111');

    const chk = evaluateEvenParityBit({
      mode: 'check',
      message: '10100',
      position: '',
    });
    assert.equal(chk.result?.isValid, true);
  });
});

{
  const example = calculateGenerate(
    WORKED_EXAMPLE.inputs.message,
    WORKED_EXAMPLE.inputs.position,
  );
  assert.equal(example.onesCount, WORKED_EXAMPLE.outputs.onesCount);
  assert.equal(example.parityBit, WORKED_EXAMPLE.outputs.parityBit);
  assert.equal(example.finalMessage, WORKED_EXAMPLE.outputs.finalMessage);
  assert.equal(example.totalOnes, WORKED_EXAMPLE.outputs.totalOnes);
  assert.equal(example.isValid, WORKED_EXAMPLE.outputs.isValid);
  assert.equal(example.statusLabel, WORKED_EXAMPLE.outputs.statusLabel);
}
