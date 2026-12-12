import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWoodFence } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateWoodFence(WORKED_EXAMPLE.inputs);
    assert.equal(r.posts, WORKED_EXAMPLE.outputs.posts);
    assert.equal(r.sections, WORKED_EXAMPLE.outputs.sections);
    assert.equal(r.postLengthM, WORKED_EXAMPLE.outputs.postLengthM);
    assert.equal(r.rails, WORKED_EXAMPLE.outputs.rails);
    assert.equal(r.pickets, WORKED_EXAMPLE.outputs.pickets);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
