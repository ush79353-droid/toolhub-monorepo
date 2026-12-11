import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildCeilingResult,
  calculateCeiling,
  isIntegerValue,
  parseNumber,
} from './calculation';
import { evaluateCeiling } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('parseNumber', () => {
  it('rejects invalid and Infinity', () => {
    assert.equal(parseNumber(''), null);
    assert.equal(parseNumber('abc'), null);
    assert.equal(parseNumber('Infinity'), null);
    assert.equal(parseNumber('11.2'), 11.2);
  });
});

describe('calculateCeiling — prompt table', () => {
  const cases: [number, number][] = [
    [11.2, 12],
    [11.8, 12],
    [11, 11],
    [5.01, 6],
    [5.99, 6],
    [0, 0],
    [-1.2, -1],
    [-2.3, -2],
    [-5.7, -5],
    [-5, -5],
    [-5.01, -5],
    [3.0001, 4],
    [-3.0001, -3],
    [100.25, 101],
    [-100.25, -100],
  ];

  for (const [input, expected] of cases) {
    it(`⌈${input}⌉ = ${expected}`, () => {
      assert.equal(calculateCeiling(input), expected);
    });
  }
});

describe('build / validation', () => {
  it('integer path', () => {
    assert.equal(isIntegerValue(5), true);
    const r = buildCeilingResult(5)!;
    assert.equal(r.ceiling, 5);
    assert.equal(r.isInteger, true);
  });

  it('incomplete when empty', () => {
    const e = evaluateCeiling({ x: '' });
    assert.equal(e.incomplete, true);
  });

  it('errors on invalid', () => {
    const e = evaluateCeiling({ x: 'nope' });
    assert.ok(e.errors.x);
  });
});

describe('WORKED_EXAMPLE', () => {
  it('matches buildCeilingResult', () => {
    const r = buildCeilingResult(WORKED_EXAMPLE.inputs.x)!;
    assert.ok(r);
    assert.ok(Math.abs(r.x - WORKED_EXAMPLE.outputs.x) < 1e-6);
    assert.equal(r.ceiling, WORKED_EXAMPLE.outputs.ceiling);
    assert.equal(r.isInteger, WORKED_EXAMPLE.outputs.isInteger);
    assert.equal(r.formattedX, WORKED_EXAMPLE.outputs.formattedX);
    assert.equal(r.formattedCeiling, WORKED_EXAMPLE.outputs.formattedCeiling);
    assert.equal(r.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  });
});
