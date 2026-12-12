import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateD50M,
  calculateRipRapVolume,
  calculateVelocityFromD50,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('rip-rap', () => {
  it('matches Omni Isbash sample D50 ≈ 9.442 cm', () => {
    const d50 = calculateD50M({
      velocityMs: 2,
      g: 9.806,
      c: 1.2,
      specificGravity: 2.5,
    });
    assert.ok(Math.abs(d50 - 0.09442) < 1e-5);
    assert.ok(Math.abs(d50 * 100 - 9.442) < 0.01);
  });

  it('inverts D50 back to velocity', () => {
    const d50 = calculateD50M({
      velocityMs: 2,
      g: 9.806,
      c: 1.2,
      specificGravity: 2.5,
    });
    const v = calculateVelocityFromD50({
      d50M: d50,
      g: 9.806,
      c: 1.2,
      specificGravity: 2.5,
    });
    assert.ok(Math.abs(v - 2) < 1e-6);
  });

  it('applies waste to volume and weight', () => {
    const r = calculateRipRapVolume({
      areaM2: 10,
      depthM: 0.2,
      densityKgM3: 1680,
      wastePct: 10,
    });
    assert.equal(r.volumeM3, 2.2);
    assert.equal(r.weightKg, 3696);
  });
});

{
  const actual = calculateD50M({
    velocityMs: WORKED_EXAMPLE.inputs.velocityMs,
    g: WORKED_EXAMPLE.inputs.g,
    c: WORKED_EXAMPLE.inputs.c,
    specificGravity: WORKED_EXAMPLE.inputs.specificGravity,
  });
  assert.ok(Math.abs(actual - WORKED_EXAMPLE.outputs.d50M) < 1e-6);
}
