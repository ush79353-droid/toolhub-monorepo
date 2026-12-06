import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFenceEstimate } from './calculation';

describe('fence-estimate', () => {
  it('matches 8 m / 2 m layout with cuboid concrete', () => {
    const r = calculateFenceEstimate({
      lengthM: 8,
      postSpacingM: 2,
      heightM: 1.8,
      railsPerSection: 2,
      picketWidthM: 0.1,
      picketSpacingM: 0.02,
      footingShape: 'cuboid',
      postWidthM: 0.15,
      postThicknessM: 0.15,
      postDiameterM: 0.15,
    });
    assert.equal(r.posts, 5);
    assert.equal(r.rails, 8);
    assert.equal(r.pickets, 67);
    // 5 × 0.162 = 0.81
    assert.ok(Math.abs(r.concreteVolumeM3 - 0.81) < 1e-6);
  });

  it('matches Omni 300 ft / 7 ft → 44 posts', () => {
    const lengthM = 300 * 0.3048;
    const spacingM = 7 * 0.3048;
    const r = calculateFenceEstimate({
      lengthM,
      postSpacingM: spacingM,
      heightM: 1.8,
      railsPerSection: 2,
      picketWidthM: 0.14,
      picketSpacingM: 0.06,
      footingShape: 'cuboid',
      postWidthM: 0.1,
      postThicknessM: 0.1,
      postDiameterM: 0.1,
    });
    assert.equal(r.posts, 44);
  });
});
