import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBirdsmouthCut,
  thetaFromPitch,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('birdsmouth-cut', () => {
  it('Omni FAQ: 4 in seat @ 25° → heel ≈ 1.865 in', () => {
    const theta = thetaFromPitch({ mode: 'angle', angleDeg: 25 });
    const r = calculateBirdsmouthCut({
      buildingWidthM: 10,
      ridgeThicknessM: 0.025,
      thetaRad: theta,
      seatCutM: 4 * 0.0254,
      overhangM: 0.5,
    });
    const heelIn = r.heelCutCm / 2.54;
    assert.ok(Math.abs(heelIn - 1.865) < 0.01);
  });

  it('run X = (W − t)/2 and pitch % matches tan', () => {
    const theta = thetaFromPitch({ mode: 'angle', angleDeg: 30 });
    const r = calculateBirdsmouthCut({
      buildingWidthM: 8,
      ridgeThicknessM: 0.04,
      thetaRad: theta,
      seatCutM: 0.1,
      overhangM: 0.6,
    });
    assert.ok(Math.abs(r.runXM - (8 - 0.04) / 2) < 1e-9);
    assert.ok(Math.abs(r.pitchPercent - 100 * Math.tan(theta)) < 1e-3);
    assert.ok(r.rafterLengthM > r.segmentLengthM);
  });

  it('x:12 mode agrees with angle for 6:12', () => {
    const fromX = thetaFromPitch({ mode: 'x12', x12: 6 });
    const fromA = thetaFromPitch({
      mode: 'angle',
      angleDeg: (Math.atan(6 / 12) * 180) / Math.PI,
    });
    assert.ok(Math.abs(fromX - fromA) < 1e-12);
  });

  it('worked example matches engine', () => {
    const theta = thetaFromPitch({
      mode: 'angle',
      angleDeg: WORKED_EXAMPLE.inputs.angleDeg,
    });
    const example = calculateBirdsmouthCut({
      buildingWidthM: WORKED_EXAMPLE.inputs.buildingWidthM,
      ridgeThicknessM: WORKED_EXAMPLE.inputs.ridgeThicknessM,
      thetaRad: theta,
      seatCutM: WORKED_EXAMPLE.inputs.seatCutM,
      overhangM: WORKED_EXAMPLE.inputs.overhangM,
    });
    assert.equal(example.thetaDeg, WORKED_EXAMPLE.outputs.thetaDeg);
    assert.ok(Math.abs(example.pitchPercent - WORKED_EXAMPLE.outputs.pitchPercent) < 1e-6);
    assert.ok(Math.abs(example.pitchX12 - WORKED_EXAMPLE.outputs.pitchX12) < 1e-6);
    assert.ok(Math.abs(example.runXM - WORKED_EXAMPLE.outputs.runXM) < 1e-6);
    assert.ok(Math.abs(example.riseYM - WORKED_EXAMPLE.outputs.riseYM) < 1e-6);
    assert.ok(Math.abs(example.segmentLengthM - WORKED_EXAMPLE.outputs.segmentLengthM) < 1e-6);
    assert.ok(Math.abs(example.rafterLengthM - WORKED_EXAMPLE.outputs.rafterLengthM) < 1e-6);
    assert.ok(Math.abs(example.heelCutCm - WORKED_EXAMPLE.outputs.heelCutCm) < 1e-6);
    assert.ok(Math.abs(example.minRafterDepthCm - WORKED_EXAMPLE.outputs.minRafterDepthCm) < 1e-6);
    assert.ok(Math.abs(example.minRidgeDepthCm - WORKED_EXAMPLE.outputs.minRidgeDepthCm) < 1e-6);
    assert.ok(Math.abs(example.heightAbovePlateCm - WORKED_EXAMPLE.outputs.heightAbovePlateCm) < 1e-6);
  });
});
