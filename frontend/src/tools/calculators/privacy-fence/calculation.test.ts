import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePrivacyFence } from './calculation';

describe('privacy-fence', () => {
  it('matches Omni FAQ: 8 m / 2 m spacing → 5 posts', () => {
    const r = calculatePrivacyFence({
      lengthM: 8,
      postSpacingM: 2,
      heightM: 1.8,
      railsPerSection: 2,
      picketWidthM: 0.1,
      picketSpacingM: 0.02,
    });
    assert.equal(r.posts, 5);
    assert.equal(r.sections, 4);
    assert.equal(r.postLengthM, 2.7);
    assert.equal(r.rails, 8);
    // pickets ceil(8 / 0.12) = ceil(66.666) = 67
    assert.equal(r.pickets, 67);
  });

  it('rounds posts up for fractional sections', () => {
    const r = calculatePrivacyFence({
      lengthM: 10,
      postSpacingM: 3,
      heightM: 2,
      railsPerSection: 3,
      picketWidthM: 0.15,
      picketSpacingM: 0,
    });
    // ceil(10/3)+1 = 4+1 = 5
    assert.equal(r.posts, 5);
    assert.equal(r.sections, 4);
    assert.equal(r.rails, 12);
    assert.equal(r.pickets, Math.ceil(10 / 0.15));
  });
});
