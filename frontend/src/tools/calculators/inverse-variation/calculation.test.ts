/**
 * Inverse Variation Calculator — acceptance cases.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateK,
  calculateX,
  calculateY,
  generateHyperbolaPoints,
  solveInverseVariation,
  verifyInverseVariation,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('inverse-variation', () => {
  it('computes y, x, and k', () => {
    assert.equal(calculateY(24, 6), 4);
    assert.equal(calculateX(36, 6), 6);
    assert.equal(calculateK(5, 8), 40);
    assert.equal(calculateY(100, 10), 10);
    assert.equal(calculateY(12, 3), 4);
    assert.equal(calculateY(-24, 6), -4);
    assert.equal(calculateY(24, -6), -4);
    assert.equal(calculateY(0, 5), 0);
  });

  it('rejects x = 0 when solving for y', () => {
    assert.equal(calculateY(24, 0), null);
    const out = solveInverseVariation({ k: 24, x: 0, y: null });
    assert.equal(out.ok, false);
  });

  it('solves missing y from k and x', () => {
    const out = solveInverseVariation({ k: 24, x: 6, y: null });
    assert.equal(out.ok, true);
    if (out.ok) {
      assert.equal(out.result.solved, 'y');
      assert.equal(out.result.y, 4);
    }
  });

  it('solves missing x and k', () => {
    const ox = solveInverseVariation({ k: 36, x: null, y: 6 });
    assert.equal(ox.ok, true);
    if (ox.ok) assert.equal(ox.result.x, 6);

    const ok = solveInverseVariation({ k: null, x: 5, y: 8 });
    assert.equal(ok.ok, true);
    if (ok.ok) assert.equal(ok.result.k, 40);
  });

  it('verifies three consistent values', () => {
    assert.equal(verifyInverseVariation(4, 6, 24), true);
    const out = solveInverseVariation({ k: 24, x: 6, y: 4 });
    assert.equal(out.ok, true);
    if (out.ok) assert.equal(out.result.solved, 'verified');
  });

  it('generates hyperbola branches with a gap at x = 0', () => {
    const g = generateHyperbolaPoints(24, 10);
    assert.ok(g.left.length > 10);
    assert.ok(g.right.length > 10);
    assert.ok(g.left.every((p) => p.x < 0));
    assert.ok(g.right.every((p) => p.x > 0));
  });
});

const workedY = calculateY(WORKED_EXAMPLE.inputs.k, WORKED_EXAMPLE.inputs.x);
assert.equal(workedY, WORKED_EXAMPLE.outputs.y);
