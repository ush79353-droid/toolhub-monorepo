import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFenceMaterial } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const example = calculateFenceMaterial(WORKED_EXAMPLE.inputs);
  assert.equal(example.posts, WORKED_EXAMPLE.outputs.posts);
  assert.equal(example.sections, WORKED_EXAMPLE.outputs.sections);
  assert.ok(Math.abs(example.postLengthM - WORKED_EXAMPLE.outputs.postLengthM) < 1e-6);
  assert.equal(example.rails, WORKED_EXAMPLE.outputs.rails);
  assert.equal(example.pickets, WORKED_EXAMPLE.outputs.pickets);
  assert.ok(Math.abs(example.concreteVolumeM3 - WORKED_EXAMPLE.outputs.concreteVolumeM3) < 1e-6);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('fence-material calculation.test.ts: ok');
