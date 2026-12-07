import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWoodFence } from './calculation';

describe('wood-fence', () => {
  it('Omni FAQ: 10 cm pickets / 2 cm gap on 2 m → 17 pickets', () => {
    const r = calculateWoodFence({
      lengthM: 2,
      postSpacingM: 2.5,
      heightM: 1.5,
      railsPerSection: 2,
      picketWidthM: 0.1,
      picketSpacingM: 0.02,
    });
    assert.equal(r.pickets, 17);
    assert.equal(r.sections, 1);
    assert.equal(r.posts, 2);
  });

  it('10 m / 2.5 m spacing → 4 sections / 5 posts', () => {
    const r = calculateWoodFence({
      lengthM: 10,
      postSpacingM: 2.5,
      heightM: 1.8,
      railsPerSection: 2,
      picketWidthM: 0.1,
      picketSpacingM: 0.02,
    });
    assert.equal(r.sections, 4);
    assert.equal(r.posts, 5);
    assert.equal(r.rails, 8);
    assert.ok(Math.abs(r.postLengthM - 2.7) < 1e-9);
  });
});
