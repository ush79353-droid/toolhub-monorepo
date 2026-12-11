import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFence } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('fence', () => {
  it('matches Omni FAQ: 8 m / 2 m spacing → 5 posts', () => {
    const r = calculateFence({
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
    const r = calculateFence({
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

{
  const example = calculateFence(WORKED_EXAMPLE.inputs);
  assert.equal(example.posts, WORKED_EXAMPLE.outputs.posts);
  assert.equal(example.sections, WORKED_EXAMPLE.outputs.sections);
  assert.ok(Math.abs(example.postLengthM - WORKED_EXAMPLE.outputs.postLengthM) < 1e-6);
  assert.equal(example.rails, WORKED_EXAMPLE.outputs.rails);
  assert.equal(example.pickets, WORKED_EXAMPLE.outputs.pickets);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('fence calculation.test.ts: ok');
