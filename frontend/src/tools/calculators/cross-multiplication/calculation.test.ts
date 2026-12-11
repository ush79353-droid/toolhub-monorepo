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
import { WORKED_EXAMPLE } from './worked-example';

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

const worked = buildSolveResult(
  WORKED_EXAMPLE.inputs.mode,
  WORKED_EXAMPLE.inputs.unknown,
  {
    a: WORKED_EXAMPLE.inputs.a,
    b: WORKED_EXAMPLE.inputs.b,
    d: WORKED_EXAMPLE.inputs.d,
  },
);
assert.ok(worked);
assert.equal(worked.solvedValue, WORKED_EXAMPLE.outputs.solvedValue);
assert.equal(worked.formattedSolved, WORKED_EXAMPLE.outputs.formattedSolved);
assert.equal(worked.c, WORKED_EXAMPLE.outputs.c);
assert.equal(worked.crossAD, WORKED_EXAMPLE.outputs.crossAD);
assert.equal(worked.crossBC, WORKED_EXAMPLE.outputs.crossBC);
assert.equal(worked.proportionLabel, WORKED_EXAMPLE.outputs.proportionLabel);
assert.equal(worked.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
assert.equal(worked.verified, WORKED_EXAMPLE.outputs.verified);

console.log('cross-multiplication/calculation.test.ts: ok');
