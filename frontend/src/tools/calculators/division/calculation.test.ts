import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateLongDivision,
  divideScaled,
  integerDivide,
  longDivisionBigInt,
  parseNumber,
} from './calculation';
import { evaluateDivision } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('parseNumber', () => {
  it('parses and rejects bad input', () => {
    assert.equal(parseNumber('12.6'), 12.6);
    assert.equal(parseNumber('abc'), null);
  });
});

describe('prompt table', () => {
  const cases: [number, number, number][] = [
    [100, 5, 20],
    [17, 5, 3.4],
    [23, 4, 5.75],
    [144, 12, 12],
    [12.6, 0.3, 42],
    [10, 4, 2.5],
    [-24, 6, -4],
    [24, -6, -4],
    [-36, -9, 4],
    [0, 8, 0],
  ];

  for (const [a, b, expected] of cases) {
    it(`${a}÷${b} = ${expected}`, () => {
      const d = divideScaled(a, b, 6)!;
      assert.ok(Math.abs(d.value - expected) < 1e-9);
    });
  }

  it('1÷3 ≈ 0.333333', () => {
    const d = divideScaled(1, 3, 6)!;
    assert.ok(Math.abs(d.value - 0.333333) < 1e-6);
  });
});

describe('integer quotient and remainder', () => {
  it('17÷5 → Q=3 R=2', () => {
    const r = integerDivide(17, 5)!;
    assert.equal(r.q, 3);
    assert.equal(r.r, 2);
    assert.equal(17, 5 * r.q + r.r);
  });

  it('23÷4 → Q=5 R=3', () => {
    const r = integerDivide(23, 4)!;
    assert.equal(r.q, 5);
    assert.equal(r.r, 3);
  });
});

describe('long division 65321÷31', () => {
  it('quotient 2107 remainder 4', () => {
    const ld = longDivisionBigInt(65321n, 31n);
    assert.equal(ld.quotient, 2107n);
    assert.equal(ld.remainder, 4n);
    assert.ok(ld.steps.length > 0);

    const signed = calculateLongDivision(65321, 31)!;
    assert.equal(signed.q, 2107);
    assert.equal(signed.r, 4);
  });
});

describe('evaluateDivision', () => {
  it('default 17÷5', () => {
    const e = evaluateDivision(createDefaultInput());
    assert.equal(e.incomplete, false);
    assert.ok(e.result);
    assert.ok(Math.abs(e.result!.quotient - 3.4) < 1e-9);
    assert.equal(e.result!.integerQuotient, 3);
    assert.equal(e.result!.remainder, 2);
  });

  it('rejects division by zero', () => {
    const e = evaluateDivision({ ...createDefaultInput(), b: '0' });
    assert.ok(e.errors.b);
    assert.equal(e.result, null);
  });

  it('12.6÷0.3 in decimal mode', () => {
    const e = evaluateDivision({
      mode: 'decimal',
      a: '12.6',
      b: '0.3',
      precision: '6',
    });
    assert.equal(e.result?.quotient, 42);
  });

  it('long mode requires integers', () => {
    const e = evaluateDivision({
      mode: 'long',
      a: '12.5',
      b: '2',
      precision: '6',
    });
    assert.ok(e.errors.form || e.errors.a);
    assert.equal(e.result, null);
  });

  it('incomplete when empty', () => {
    const e = evaluateDivision({ ...createDefaultInput(), a: '' });
    assert.equal(e.incomplete, true);
  });
});

describe('worked example lock', () => {
  it('matches WORKED_EXAMPLE literals', () => {
    const d = divideScaled(
      WORKED_EXAMPLE.inputs.a,
      WORKED_EXAMPLE.inputs.b,
      WORKED_EXAMPLE.inputs.precision,
    )!;
    assert.ok(d);
    assert.ok(Math.abs(d.value - WORKED_EXAMPLE.outputs.value) < 1e-6);
    assert.equal(d.repeating, WORKED_EXAMPLE.outputs.repeating);
    assert.equal(d.exact, WORKED_EXAMPLE.outputs.exact);
  });
});
