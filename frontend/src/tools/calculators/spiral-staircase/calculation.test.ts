import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSpiralStaircase } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('spiral-staircase', () => {
  it('FAQ: 144 in rise / 9.5 in max → 16 steps', () => {
    const r = calculateSpiralStaircase({
      insideDiameterCm: 15,
      outsideDiameterCm: 150,
      rotationDeg: 360,
      totalRiseCm: 144 * 2.54,
      maxRiserCm: 9.5 * 2.54,
    });
    assert.equal(r.steps, 16);
    assert.equal(r.treads, 15);
    assert.ok(Math.abs(r.actualRiserCm - (144 * 2.54) / 16) < 1e-6);
  });

  it('FAQ: 19 steps / 360° → tread angle 20°', () => {
    // Choose rise/max so ceil gives exactly 19 steps with actual = max.
    const maxRiserCm = 20;
    const totalRiseCm = 19 * maxRiserCm;
    const r = calculateSpiralStaircase({
      insideDiameterCm: 20,
      outsideDiameterCm: 160,
      rotationDeg: 360,
      totalRiseCm,
      maxRiserCm,
    });
    assert.equal(r.steps, 19);
    assert.equal(r.treads, 18);
    assert.ok(Math.abs(r.treadAngleDeg - 20) < 1e-9);
  });

  it('Omni-style arcs, length, and helix for 15 steps / 360°', () => {
    const r = calculateSpiralStaircase({
      insideDiameterCm: 20,
      outsideDiameterCm: 160,
      rotationDeg: 360,
      totalRiseCm: 280,
      maxRiserCm: 20,
    });
    // 280/20 = 14 exactly → 14 steps, 13 treads
    assert.equal(r.steps, 14);
    assert.equal(r.treads, 13);
    assert.equal(r.actualRiserCm, 20);
    assert.ok(Math.abs(r.treadAngleDeg - 360 / 13) < 1e-3);
    assert.equal(r.treadLengthCm, 70);
    const theta = (r.treadAngleDeg * Math.PI) / 180;
    assert.ok(Math.abs(r.innerArcCm - theta * 10) < 0.02);
    assert.ok(Math.abs(r.outerArcCm - theta * 80) < 0.02);
    assert.ok(Math.abs(r.treadDepthCheckCm - theta * ((2 / 3) * 80)) < 0.02);
    const handrailSeg = Math.sqrt(r.outerArcCm ** 2 + 20 ** 2);
    assert.ok(Math.abs(r.handrailLengthCm - handrailSeg * 14) < 0.05);
    assert.equal(
      r.headroomClearanceCm,
      Math.round(20 * Math.floor(360 / r.treadAngleDeg) * 1e4) / 1e4,
    );
  });

  it('locks WORKED_EXAMPLE', () => {
    const r = calculateSpiralStaircase({ ...WORKED_EXAMPLE.inputs });
    assert.equal(r.steps, WORKED_EXAMPLE.outputs.steps);
    assert.equal(r.treads, WORKED_EXAMPLE.outputs.treads);
    assert.ok(
      Math.abs(r.actualRiserCm - WORKED_EXAMPLE.outputs.actualRiserCm) < 1e-6,
    );
    assert.ok(
      Math.abs(r.treadAngleDeg - WORKED_EXAMPLE.outputs.treadAngleDeg) < 1e-6,
    );
    assert.ok(
      Math.abs(r.treadLengthCm - WORKED_EXAMPLE.outputs.treadLengthCm) < 1e-6,
    );
    assert.ok(
      Math.abs(
        r.headroomClearanceCm - WORKED_EXAMPLE.outputs.headroomClearanceCm,
      ) < 1e-6,
    );
  });
});
