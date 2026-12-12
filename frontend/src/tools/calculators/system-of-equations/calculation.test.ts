/**
 * System of equations fixtures.
 * Run: npx tsx --test src/tools/calculators/system-of-equations/calculation.test.ts
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  nearZero,
  solve2x2,
  solve3x3,
  solveGaussian,
} from './calculation';
import { evaluateSystemOfEquations } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('system of equations', () => {
  it('Test 1 — x+y=10, x−y=2 → (6,4)', () => {
    const r = solve2x2(1, 1, 10, 1, -1, 2, 'auto', 4);
    assert.equal(r.kind, 'unique');
    assert.ok(nearZero((r.values[0] ?? 0) - 6));
    assert.ok(nearZero((r.values[1] ?? 0) - 4));
  });

  it('Test 2 — 2x+3y=13, x−y=1 → (3.2, 2.2)', () => {
    const r = solve2x2(2, 3, 13, 1, -1, 1, 'elimination', 4);
    assert.equal(r.kind, 'unique');
    assert.ok(nearZero((r.values[0] ?? 0) - 3.2));
    assert.ok(nearZero((r.values[1] ?? 0) - 2.2));
  });

  it('Test 3 — fractional 3x−4y=8, x+y=4', () => {
    const r = solve2x2(3, -4, 8, 1, 1, 4, 'substitution', 4);
    assert.ok(nearZero((r.values[0] ?? 0) - 24 / 7));
    assert.ok(nearZero((r.values[1] ?? 0) - 4 / 7));
  });

  it('Test 4 — no solution', () => {
    const r = solve2x2(1, 1, 4, 2, 2, 10, 'auto', 4);
    assert.equal(r.kind, 'none');
  });

  it('Test 5 — infinite solutions', () => {
    const r = solve2x2(2, 4, 8, 1, 2, 4, 'matrix', 4);
    assert.equal(r.kind, 'infinite');
  });

  it('Test 6 — zero coefficient', () => {
    const r = solve2x2(0, 1, 5, 1, 1, 8, 'auto', 4);
    assert.ok(nearZero((r.values[0] ?? 0) - 3));
    assert.ok(nearZero((r.values[1] ?? 0) - 5));
  });

  it('Test 7 — negative coeffs → (2,5)', () => {
    const r = solve2x2(-2, 1, 1, 1, 1, 7, 'auto', 4);
    assert.ok(nearZero((r.values[0] ?? 0) - 2));
    assert.ok(nearZero((r.values[1] ?? 0) - 5));
  });

  it('Test 8 — three variables → (1,2,3)', () => {
    const r = solve3x3(
      [1, 1, 1, 6, 2, -1, 1, 3, 1, 2, -1, 2],
      'gaussian',
      4,
    );
    assert.equal(r.kind, 'unique');
    assert.ok(nearZero((r.values[0] ?? 0) - 1));
    assert.ok(nearZero((r.values[1] ?? 0) - 2));
    assert.ok(nearZero((r.values[2] ?? 0) - 3));
  });

  it('Test 9 — three-variable inconsistent', () => {
    const r = solve3x3(
      [1, 1, 1, 3, 1, 1, 1, 5, 2, 1, -1, 1],
      'gaussian',
      4,
    );
    assert.equal(r.kind, 'none');
  });

  it('Test 10 — three-variable dependent', () => {
    // Row3 = Row1+Row2, consistent
    const g = solveGaussian(
      [
        [1, 1, 1],
        [2, -1, 1],
        [3, 0, 2],
      ],
      [6, 3, 9],
    );
    assert.equal(g.kind, 'infinite');
  });

  it('validation default 2x+3y=13, x−y=1', () => {
    const e = evaluateSystemOfEquations({
      size: 2,
      method: 'auto',
      precision: 4,
      coeffs: ['2', '3', '13', '1', '-1', '1'],
    });
    assert.ok(e.result);
    assert.equal(e.result!.kind, 'unique');
    assert.ok(nearZero((e.result!.values[0] ?? 0) - 3.2));
  });
});

const example = solve2x2(
  WORKED_EXAMPLE.inputs.a1,
  WORKED_EXAMPLE.inputs.b1,
  WORKED_EXAMPLE.inputs.c1,
  WORKED_EXAMPLE.inputs.a2,
  WORKED_EXAMPLE.inputs.b2,
  WORKED_EXAMPLE.inputs.c2,
  WORKED_EXAMPLE.inputs.methodRequested,
  WORKED_EXAMPLE.inputs.precision,
);
assert.equal(example.kind, WORKED_EXAMPLE.outputs.kind);
assert.ok(nearZero((example.values[0] ?? 0) - WORKED_EXAMPLE.outputs.values[0]));
assert.ok(nearZero((example.values[1] ?? 0) - WORKED_EXAMPLE.outputs.values[1]));
assert.equal(example.formattedValues[0], WORKED_EXAMPLE.outputs.formattedValues[0]);
assert.equal(example.formattedValues[1], WORKED_EXAMPLE.outputs.formattedValues[1]);
assert.equal(example.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
assert.equal(example.methodUsed, WORKED_EXAMPLE.outputs.methodUsed);
