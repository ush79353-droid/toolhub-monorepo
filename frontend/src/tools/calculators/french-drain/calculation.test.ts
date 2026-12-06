import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFrenchDrain } from './calculation';
import { SCH40_4IN_OD_CM } from './types';

describe('french-drain', () => {
  it('Omni sample ~14.5 ft³ gravel (0% waste)', () => {
    // 10 in × 1 ft × 20 ft trench; Sch40 4.5 in OD
    const r = calculateFrenchDrain({
      withPerforatedPipe: true,
      fabric: 'none',
      trenchWidthCm: 25.4,
      trenchDepthCm: 30.48,
      trenchLengthM: 6.096,
      outsideDiameterCm: SCH40_4IN_OD_CM,
      standardPipeLengthM: 3,
      gravelWastePercent: 0,
      fabricOverlapCm: 30,
    });
    assert.ok(Math.abs(r.gravelVolumeM3 - 0.4105) < 0.002);
    assert.equal(r.pipesNeeded, 3); // ceil(~6.096/3)
  });

  it('pipeless gravel equals trench volume with waste', () => {
    const r = calculateFrenchDrain({
      withPerforatedPipe: false,
      fabric: 'top',
      trenchWidthCm: 30,
      trenchDepthCm: 40,
      trenchLengthM: 10,
      outsideDiameterCm: SCH40_4IN_OD_CM,
      standardPipeLengthM: 3,
      gravelWastePercent: 10,
      fabricOverlapCm: 0,
    });
    assert.equal(r.trenchVolumeM3, 1.2);
    assert.equal(r.gravelVolumeM3, 1.32);
    assert.equal(r.fabricAreaM2, 3);
    assert.equal(r.pipesNeeded, null);
  });
});
