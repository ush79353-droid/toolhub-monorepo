import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateComputerScienceParity,
  calculateMathematicsParity,
  computerScienceParityFromBinary,
  countOnes,
  decimalAbsToBinary,
  mathematicalParity,
} from './calculation';
import { evaluateParity } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('parity-calculator', () => {
  it('mathematics even/odd fixtures', () => {
    assert.deepEqual(mathematicalParity(10n), { parity: 'Even', remainder: 0 });
    assert.deepEqual(mathematicalParity(7n), { parity: 'Odd', remainder: 1 });
    assert.deepEqual(mathematicalParity(0n), { parity: 'Even', remainder: 0 });
    assert.deepEqual(mathematicalParity(-8n), { parity: 'Even', remainder: 0 });
    assert.deepEqual(mathematicalParity(-7n), { parity: 'Odd', remainder: 1 });
  });

  it('CS binary fixtures', () => {
    assert.equal(countOnes('1011'), 3);
    assert.equal(computerScienceParityFromBinary('1011').parity, 'Odd');
    assert.equal(computerScienceParityFromBinary('1010').parity, 'Even');
    assert.equal(computerScienceParityFromBinary('0000').parity, 'Even');
    assert.equal(computerScienceParityFromBinary('1111').parity, 'Even');
    assert.equal(computerScienceParityFromBinary('1100101').parity, 'Even');
  });

  it('CS decimal → binary bit count', () => {
    assert.equal(decimalAbsToBinary(11n), '1011');
    assert.equal(decimalAbsToBinary(15n), '1111');
    assert.equal(decimalAbsToBinary(-11n), '1011');
    const r11 = calculateComputerScienceParity({
      numberBase: '10',
      raw: '11',
      binary: '1011',
    });
    assert.equal(r11.parity, 'Odd');
    assert.equal(r11.onesCount, 3);
    const r15 = calculateComputerScienceParity({
      numberBase: '10',
      raw: '15',
      binary: '1111',
    });
    assert.equal(r15.parity, 'Even');
  });

  it('math vs CS differ for some values', () => {
    // 2 is even mathematically; binary 10 has one 1 → odd CS parity
    assert.equal(mathematicalParity(2n).parity, 'Even');
    assert.equal(computerScienceParityFromBinary('10').parity, 'Odd');
  });

  it('evaluate mathematics happy path', () => {
    const r = evaluateParity({
      parityType: 'mathematics',
      numberBase: '10',
      number: '10',
    });
    assert.equal(r.result?.parity, 'Even');
    assert.equal(r.result?.remainder, 0);
  });

  it('evaluate rejects fractions in mathematics', () => {
    const r = evaluateParity({
      parityType: 'mathematics',
      numberBase: '10',
      number: '2.5',
    });
    assert.equal(r.result, null);
    assert.ok(r.errors.number);
  });

  it('evaluate CS binary preserves leading zeros', () => {
    const r = evaluateParity({
      parityType: 'computer-science',
      numberBase: '2',
      number: '0000',
    });
    assert.equal(r.result?.binaryRepresentation, '0000');
    assert.equal(r.result?.onesCount, 0);
    assert.equal(r.result?.parity, 'Even');
  });

  it('evaluate CS decimal 11', () => {
    const r = evaluateParity({
      parityType: 'computer-science',
      numberBase: '10',
      number: '11',
    });
    assert.equal(r.result?.binaryRepresentation, '1011');
    assert.equal(r.result?.parity, 'Odd');
  });

  it('calculateMathematicsParity labels', () => {
    const r = calculateMathematicsParity({
      numberBase: '10',
      raw: '7',
      value: 7n,
    });
    assert.equal(r.statusLabel, 'Odd');
  });

  it('worked example locks mathematics parity of 10', () => {
    const example = calculateMathematicsParity({
      numberBase: WORKED_EXAMPLE.inputs.numberBase,
      raw: WORKED_EXAMPLE.inputs.raw,
      value: BigInt(WORKED_EXAMPLE.inputs.value),
    });
    assert.equal(example.parityType, WORKED_EXAMPLE.outputs.parityType);
    assert.equal(example.remainder, WORKED_EXAMPLE.outputs.remainder);
    assert.equal(example.parity, WORKED_EXAMPLE.outputs.parity);
    assert.equal(example.statusLabel, WORKED_EXAMPLE.outputs.statusLabel);
    assert.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
  });
});
