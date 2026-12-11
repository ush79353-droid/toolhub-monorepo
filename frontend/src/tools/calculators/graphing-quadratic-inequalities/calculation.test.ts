/**
 * Graphing Quadratic Inequalities — acceptance cases.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildQuadraticInequalityResult,
  calculateDiscriminant,
  calculateIntervalNotation,
  calculateRoots,
  calculateVertex,
  formatQuadratic,
  parseNumber,
  solveQuadraticInequality,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('graphing-quadratic-inequalities', () => {
  it('parses fractions and formats quadratics', () => {
    assert.equal(parseNumber('3/2'), 1.5);
    assert.equal(parseNumber('-1/4'), -0.25);
    assert.equal(formatQuadratic(1, -5, 6), 'x² − 5x + 6');
    assert.equal(formatQuadratic(-1, 0, 4), '−x² + 4');
  });

  it('computes discriminant, roots, and vertex', () => {
    assert.equal(calculateDiscriminant(1, -5, 6), 1);
    const roots = calculateRoots(1, -5, 6);
    assert.equal(roots.nature, 'two-distinct');
    assert.deepEqual(roots.roots, [2, 3]);
    const v = calculateVertex(1, -5, 6);
    assert.equal(v.x, 2.5);
    assert.equal(v.y, -0.25);
  });

  it('solves classic upward open cases', () => {
    const gt = solveQuadraticInequality(1, -5, 6, 'gt');
    assert.equal(calculateIntervalNotation(gt.intervals), '(−∞,2) ∪ (3,∞)');

    const lt = solveQuadraticInequality(1, -5, 6, 'lt');
    assert.equal(calculateIntervalNotation(lt.intervals), '(2,3)');

    const lte = solveQuadraticInequality(1, -2, -3, 'lte');
    assert.equal(calculateIntervalNotation(lte.intervals), '[−1,3]');

    const gte = solveQuadraticInequality(1, -2, -3, 'gte');
    assert.equal(
      calculateIntervalNotation(gte.intervals),
      '(−∞,−1] ∪ [3,∞)',
    );
  });

  it('handles downward-opening parabola', () => {
    const r = solveQuadraticInequality(-1, 0, 4, 'gt');
    assert.equal(calculateIntervalNotation(r.intervals), '(−2,2)');
  });

  it('handles repeated roots', () => {
    const gte = solveQuadraticInequality(1, -4, 4, 'gte');
    assert.equal(gte.allReals, true);
    assert.equal(calculateIntervalNotation(gte.intervals), '(−∞,∞)');

    const lt = solveQuadraticInequality(1, -4, 4, 'lt');
    assert.equal(lt.empty, true);
    assert.equal(calculateIntervalNotation(lt.intervals), '∅');
  });

  it('handles no real roots', () => {
    const gt = solveQuadraticInequality(1, 0, 4, 'gt');
    assert.equal(gt.allReals, true);

    const lt = solveQuadraticInequality(1, 0, 4, 'lt');
    assert.equal(lt.empty, true);

    const lte = solveQuadraticInequality(1, 0, 4, 'lte');
    assert.equal(lte.empty, true);
  });

  it('builds full result for x²−5x+6>0', () => {
    const r = buildQuadraticInequalityResult(1, -5, 6, 'gt');
    assert.equal(r.inequalityDisplay, 'x² − 5x + 6 > 0');
    assert.equal(r.intervalNotation, '(−∞,2) ∪ (3,∞)');
    assert.equal(r.opensUp, true);
    assert.deepEqual(r.roots, [2, 3]);
    assert.ok(r.steps.length > 4);
  });
});

{
  const example = buildQuadraticInequalityResult(
    WORKED_EXAMPLE.inputs.a,
    WORKED_EXAMPLE.inputs.b,
    WORKED_EXAMPLE.inputs.c,
    WORKED_EXAMPLE.inputs.op,
  );
  assert.equal(example.quadraticDisplay, WORKED_EXAMPLE.outputs.quadraticDisplay);
  assert.equal(example.inequalityDisplay, WORKED_EXAMPLE.outputs.inequalityDisplay);
  assert.equal(example.discriminant, WORKED_EXAMPLE.outputs.discriminant);
  assert.equal(example.rootNature, WORKED_EXAMPLE.outputs.rootNature);
  assert.deepEqual(example.roots, [...WORKED_EXAMPLE.outputs.roots]);
  assert.deepEqual(example.rootLabels, [...WORKED_EXAMPLE.outputs.rootLabels]);
  assert.ok(Math.abs(example.vertexX - WORKED_EXAMPLE.outputs.vertexX) < 1e-6);
  assert.ok(Math.abs(example.vertexY - WORKED_EXAMPLE.outputs.vertexY) < 1e-6);
  assert.equal(example.opensUp, WORKED_EXAMPLE.outputs.opensUp);
  assert.equal(example.intervalNotation, WORKED_EXAMPLE.outputs.intervalNotation);
  assert.equal(example.empty, WORKED_EXAMPLE.outputs.empty);
  assert.equal(example.allReals, WORKED_EXAMPLE.outputs.allReals);
  assert.equal(example.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  assert.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
}
