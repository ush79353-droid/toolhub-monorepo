import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFencePicket } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('fence-picket', () => {
  it('matches Omni FAQ: 200 ft / (5+1) in → 400', () => {
    const r = calculateFencePicket({
      lengthM: 200 * 0.3048,
      picketWidthM: 5 * 0.0254,
      picketSpacingM: 1 * 0.0254,
      extras: null,
    });
    assert.equal(r.pickets, 400);
  });

  it('matches Omni 11 ft / (4+2.5) in → 21', () => {
    const r = calculateFencePicket({
      lengthM: 11 * 0.3048,
      picketWidthM: 4 * 0.0254,
      picketSpacingM: 2.5 * 0.0254,
      extras: null,
    });
    assert.equal(r.pickets, 21);
  });
});

{
  const example = calculateFencePicket(WORKED_EXAMPLE.inputs);
  assert.equal(example.pickets, WORKED_EXAMPLE.outputs.pickets);
  assert.equal(example.posts, WORKED_EXAMPLE.outputs.posts);
  assert.equal(example.sections, WORKED_EXAMPLE.outputs.sections);
  assert.equal(example.postLengthM, WORKED_EXAMPLE.outputs.postLengthM);
  assert.equal(example.rails, WORKED_EXAMPLE.outputs.rails);
  assert.equal(example.concreteVolumeM3, WORKED_EXAMPLE.outputs.concreteVolumeM3);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('fence-picket calculation.test.ts: ok');
