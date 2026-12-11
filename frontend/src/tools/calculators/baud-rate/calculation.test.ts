import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateASKBaudRate,
  calculateFSKBaudRate,
  calculateSimpleBaudRate,
  calculateSymbolFrequency,
  generateBaudResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateBaudRate } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('baud rate formulas', () => {
  it('simple: 9600/1 → 9600', () => {
    assert.equal(calculateSimpleBaudRate(9600, 1), 9600);
  });
  it('simple: 9600/2 → 4800', () => {
    assert.equal(calculateSimpleBaudRate(9600, 2), 4800);
  });
  it('simple: 9600/4 → 2400', () => {
    assert.equal(calculateSimpleBaudRate(9600, 4), 2400);
  });
  it('simple: 19200/2 → 9600', () => {
    assert.equal(calculateSimpleBaudRate(19200, 2), 9600);
  });
  it('ASK: 9600 Hz → 4800 Bd', () => {
    assert.equal(calculateASKBaudRate(9600), 4800);
  });
  it('ASK: 19200 Hz → 9600 Bd', () => {
    assert.equal(calculateASKBaudRate(19200), 9600);
  });
  it('frequency: 4800 Bd → 4800 symbols/s', () => {
    assert.equal(calculateSymbolFrequency(4800), 4800);
  });
  it('frequency: 9600 Bd → 9600 symbols/s', () => {
    assert.equal(calculateSymbolFrequency(9600), 9600);
  });
  it('FSK: BW 20000, Δf 4000 → B 8000', () => {
    assert.equal(calculateFSKBaudRate(20000, 4000), 8000);
  });
});

describe('evaluateBaudRate defaults', () => {
  it('simple default 9600/1 → 9600 Bd', () => {
    const { result, errors } = evaluateBaudRate(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.primaryValue, 9600);
  });
});

const workedBaudBd = calculateSimpleBaudRate(
  WORKED_EXAMPLE.inputs.bitRateBps,
  WORKED_EXAMPLE.inputs.bitsPerSymbol,
);
assert.equal(workedBaudBd, WORKED_EXAMPLE.outputs.baudBd);
const worked = generateBaudResult({
  method: WORKED_EXAMPLE.inputs.method,
  baudBd: workedBaudBd,
  bitsPerSymbol: WORKED_EXAMPLE.inputs.bitsPerSymbol,
});
assert.equal(worked.primaryValue, WORKED_EXAMPLE.outputs.primaryValue);
assert.equal(worked.displayPrimary, WORKED_EXAMPLE.outputs.displayPrimary);
