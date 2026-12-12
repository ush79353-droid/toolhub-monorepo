import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTreeLeaves } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateTreeLeaves', () => {
  it('equal plate and canopy diameters → leaves = LAI · plate leaves', () => {
    const r = calculateTreeLeaves({
      ...createDefaultInput(),
      plateDiameterCm: '100',
      plateLeaves: '10',
      canopyDiameterM: '1',
    });
    // plate 1 m diameter, canopy 1 m → areas equal → 4.7 * 10
    assert.equal(r.leavesOnTree, 47);
    assert.equal(r.lai, 4.7);
  });

  it('bags from squashed density', () => {
    const r = calculateTreeLeaves({
      ...createDefaultInput(),
      plateDiameterCm: '100',
      plateLeaves: '10',
      canopyDiameterM: '1',
      numberOfTrees: '1',
      squashedBallDiameterCm: '10',
      squashedLeaves: '100',
      bagVolumeL: '100',
      massOfLeafG: '1',
    });
    assert.equal(r.bagsNeeded, 1);
    assert.ok(r.totalMassKg != null);
  });

  it('rejects missing plate inputs', () => {
    assert.throws(() =>
      calculateTreeLeaves({
        ...createDefaultInput(),
        plateDiameterCm: '',
        plateLeaves: '5',
        canopyDiameterM: '2',
      }),
    );
  });
});

{
  const worked = calculateTreeLeaves({
    ...createDefaultInput(),
    ...WORKED_EXAMPLE.inputs,
  });
  assert.equal(worked.lai, WORKED_EXAMPLE.outputs.lai);
  assert.equal(worked.leavesOnTree, WORKED_EXAMPLE.outputs.leavesOnTree);
  assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
