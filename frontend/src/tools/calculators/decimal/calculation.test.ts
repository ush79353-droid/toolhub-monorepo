import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  addDecimals,
  buildDecimalResult,
  compareDecimals,
  decimalToFraction,
  divideDecimals,
  multiplyDecimals,
  roundDecimal,
  subtractDecimals,
} from './calculation';
import { evaluateDecimal } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('arithmetic', () => {
  it('add', () => {
    assert.equal(addDecimals(12.45, 3.25, 2, 2), 15.7);
    assert.equal(addDecimals(0.1, 0.2, 1, 1), 0.3);
    assert.equal(addDecimals(-2.5, 1.5, 1, 1), -1);
  });

  it('subtract', () => {
    assert.equal(subtractDecimals(15.75, 4.25, 2, 2), 11.5);
    assert.equal(subtractDecimals(0.5, 0.75, 1, 2), -0.25);
  });

  it('multiply', () => {
    assert.equal(multiplyDecimals(2.5, 1.2, 1, 1), 3);
    assert.equal(multiplyDecimals(0.25, 0.4, 2, 1), 0.1);
    assert.equal(multiplyDecimals(-2.5, 4, 1, 0), -10);
  });

  it('divide', () => {
    assert.equal(divideDecimals(12.5, 2.5)!.value, 5);
    assert.equal(divideDecimals(0.75, 0.25)!.value, 3);
    assert.equal(divideDecimals(-10, 2)!.value, -5);
    assert.ok(Math.abs(divideDecimals(1, 3, 4)!.value - 0.3333) < 1e-9);
  });
});

describe('compare / round / convert', () => {
  it('compare', () => {
    assert.equal(compareDecimals(0.75, 0.65), 'greater');
    assert.equal(compareDecimals(0.5, 0.5), 'equal');
  });

  it('round', () => {
    assert.equal(roundDecimal(12.5678, 2), 12.57);
    assert.equal(roundDecimal(8.346, 2), 8.35);
  });

  it('to fraction', () => {
    assert.equal(decimalToFraction('0.5')!.label, '1/2');
    assert.equal(decimalToFraction('0.75')!.label, '3/4');
  });

  it('to percent via build', () => {
    const r = buildDecimalResult('toPercent', '0.75', '', '2')!;
    assert.equal(r.formattedValue, '75');
  });

  it('from percent', () => {
    const r = buildDecimalResult('fromPercent', '25', '', '2')!;
    assert.equal(r.value, 0.25);
  });
});

describe('validation', () => {
  it('default add', () => {
    const e = evaluateDecimal({
      mode: 'add',
      a: '12.45',
      b: '3.25',
      precision: '2',
    });
    assert.equal(e.result?.value, 15.7);
  });

  it('div zero', () => {
    const e = evaluateDecimal({
      mode: 'divide',
      a: '1',
      b: '0',
      precision: '2',
    });
    assert.ok(e.errors.b);
  });
});

describe('worked example', () => {
  it('matches WORKED_EXAMPLE literals', () => {
    const { inputs, outputs } = WORKED_EXAMPLE;
    const result = buildDecimalResult(
      inputs.mode,
      inputs.a,
      inputs.b,
      inputs.precision
    );
    assert.ok(result);
    assert.ok(Math.abs(result!.value - outputs.value) < 1e-6);
    assert.equal(result!.formattedValue, outputs.formattedValue);
    assert.equal(result!.primaryResult, outputs.primaryResult);
  });
});
