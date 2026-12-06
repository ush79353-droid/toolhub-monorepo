import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFenceMaterial } from './calculation';

describe('fence-material', () => {
  it('matches Omni FAQ: 100 ft with 5.5"+2.5" → 150 pickets', () => {
    const lengthM = 100 * 0.3048;
    const picketWidthM = (5.5 * 0.0254);
    const picketSpacingM = (2.5 * 0.0254);
    const r = calculateFenceMaterial({
      lengthM,
      postSpacingM: 2.5,
      heightM: 1.8,
      railsPerSection: 2,
      picketWidthM,
      picketSpacingM,
      footingShape: 'cuboid',
      postWidthM: 0.15,
      postThicknessM: 0.15,
      postDiameterM: 0.15,
    });
    assert.equal(r.pickets, 150);
  });

  it('posts for 8 m / 2 m spacing', () => {
    const r = calculateFenceMaterial({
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
    assert.equal(r.sections, 4);
  });
});
