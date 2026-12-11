import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCountersinkDepth } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('countersink-depth', () => {
  it('Omni 5000 mm @ 36° → ≈7694 mm', () => {
    const r = calculateCountersinkDepth({
      diameterCm: 500, // 5000 mm
      angleDeg: 36,
    });
    const expected = 250 / Math.tan((18 * Math.PI) / 180);
    assert.equal(r.depthCm, Math.round(expected * 1e6) / 1e6);
    assert.ok(Math.abs(r.depthCm - 769.422) < 0.01);
  });

  it('solves angle from diameter and exact depth at 75°', () => {
    const diameterCm = 55;
    const depthCm = diameterCm / 2 / Math.tan((37.5 * Math.PI) / 180);
    const r = calculateCountersinkDepth({ diameterCm, depthCm });
    assert.ok(Math.abs(r.angleDeg - 75) < 1e-6);
  });

  it('worked example locked outputs', () => {
    const r = calculateCountersinkDepth({
      diameterCm: WORKED_EXAMPLE.inputs.diameterCm,
      angleDeg: WORKED_EXAMPLE.inputs.angleDeg,
    });
    assert.equal(r.diameterCm, WORKED_EXAMPLE.outputs.diameterCm);
    assert.equal(r.angleDeg, WORKED_EXAMPLE.outputs.angleDeg);
    assert.ok(Math.abs(r.depthCm - WORKED_EXAMPLE.outputs.depthCm) < 1e-6);
    assert.equal(r.solvedField, WORKED_EXAMPLE.outputs.solvedField);
  });
});
