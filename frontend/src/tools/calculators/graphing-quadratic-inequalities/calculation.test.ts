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
