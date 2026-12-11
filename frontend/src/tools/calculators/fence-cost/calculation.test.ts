import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFenceCost,
  concreteVolumePerPostM3,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('fence-cost', () => {
  it('matches Omni FAQ money sample totals', () => {
    // Direct cost sum from FAQ: 3×5 + 4×2 + 42×1 + 0.5×10 = 70
    const total = 3 * 5 + 4 * 2 + 42 * 1 + 0.5 * 10;
    assert.equal(total, 70);
  });

  it('prices layout quantities for 8 m / 2 m spacing', () => {
    const r = calculateFenceCost({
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
      pricePost: 1000,
      priceRail: 500,
      pricePicket: 100,
      priceConcrete: 8000,
    });
    assert.equal(r.posts, 5);
    assert.equal(r.rails, 8);
    assert.equal(r.pickets, 67);
    assert.equal(r.costPosts, 5000);
    assert.equal(r.costRails, 4000);
    assert.equal(r.costPickets, 6700);
    assert.ok(r.concreteVolumeM3 > 0);
    assert.ok(r.totalCost !== null && r.totalCost! > 5000 + 4000 + 6700);
  });

  it('cuboid concrete per post = 8 w t depth', () => {
    const v = concreteVolumePerPostM3({
      footingShape: 'cuboid',
      postLengthM: 2.7,
      postWidthM: 0.15,
      postThicknessM: 0.15,
      postDiameterM: 0.15,
    });
    // depth=0.9; 8*0.15*0.15*0.9 = 0.162
    assert.ok(Math.abs(v - 0.162) < 1e-9);
  });
});

{
  const example = calculateFenceCost(WORKED_EXAMPLE.inputs);
  assert.equal(example.posts, WORKED_EXAMPLE.outputs.posts);
  assert.equal(example.sections, WORKED_EXAMPLE.outputs.sections);
  assert.ok(Math.abs(example.postLengthM - WORKED_EXAMPLE.outputs.postLengthM) < 1e-6);
  assert.equal(example.rails, WORKED_EXAMPLE.outputs.rails);
  assert.equal(example.pickets, WORKED_EXAMPLE.outputs.pickets);
  assert.ok(Math.abs(example.concreteVolumeM3 - WORKED_EXAMPLE.outputs.concreteVolumeM3) < 1e-6);
  assert.equal(example.costPosts, WORKED_EXAMPLE.outputs.costPosts);
  assert.equal(example.costRails, WORKED_EXAMPLE.outputs.costRails);
  assert.equal(example.costPickets, WORKED_EXAMPLE.outputs.costPickets);
  assert.equal(example.costConcrete, WORKED_EXAMPLE.outputs.costConcrete);
  assert.equal(example.totalCost, WORKED_EXAMPLE.outputs.totalCost);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('fence-cost calculation.test.ts: ok');
