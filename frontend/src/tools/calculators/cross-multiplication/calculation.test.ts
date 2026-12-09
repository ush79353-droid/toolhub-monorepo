import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildCompareOrEquivalent,
  buildSolveResult,
  compareFractions,
  solveForA,
  solveForC,
  solveForD,
} from './calculation';
import { evaluateXm } from './validation';

describe('solve formulas', () => {
  it('prompt table', () => {
    assert.equal(solveForC(2, 3, 12), 8);
    assert.equal(solveForD(4, 5, 12), 15);
    assert.equal(solveForD(3, 7, 9), 21);
    assert.equal(solveForA(3, 8, 12), 2);
    assert.equal(solveForC(3, 4, 20), 15);
    assert.equal(solveForD(2, 5, 6), 15);
    assert.equal(solveForC(-2, 3, 9), -6);
  });
});

describe('buildSolveResult', () => {
  it('2/3 = x/12 → 8', () => {
    const r = buildSolveResult('solveC', 'C', { a: 2, b: 3, d: 12 });
    assert.ok(r);
    assert.equal(r!.solvedValue, 8);
    assert.equal(r!.verified, true);
  });

  it('x/3 = 8/12 → 2', () => {
    const r = buildSolveResult('solveA', 'A', { b: 3, c: 8, d: 12 });
    assert.equal(r!.solvedValue, 2);
  });
});

describe('compare / equivalent', () => {
  it('1/2 = 3/6', () => {
    const r = buildCompareOrEquivalent('equivalent', 1, 2, 3, 6);
    assert.equal(r.equivalent, true);
  });

  it('2/3 < 3/4', () => {
    assert.equal(compareFractions(2, 3, 3, 4), 'secondGreater');
  });
});

describe('validation', () => {
  it('default solve C', () => {
    const e = evaluateXm({
      mode: 'solveC',
      a: '2',
      b: '3',
      c: '',
      d: '12',
    });
    assert.equal(e.result?.solvedValue, 8);
  });

  it('zero denominator', () => {
    const e = evaluateXm({
      mode: 'solveC',
      a: '2',
      b: '0',
      c: '',
      d: '12',
    });
    assert.ok(e.errors.form || e.errors.b);
  });

  it('incomplete', () => {
    const e = evaluateXm({
      mode: 'solveC',
      a: '2',
      b: '',
      c: '',
      d: '12',
    });
    assert.equal(e.incomplete, true);
  });
});
