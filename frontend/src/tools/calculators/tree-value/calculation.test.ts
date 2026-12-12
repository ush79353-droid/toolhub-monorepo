import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTreeValue, CM_PER_IN, M_PER_FT } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateTreeValue', () => {
  it('Beech: 1 in × 1 ft → $1.06', () => {
    const r = calculateTreeValue({
      speciesId: 'beech',
      circumferenceCm: String(CM_PER_IN),
      heightM: String(M_PER_FT),
    });
    assert.equal(r.treeValueUsd, 1.06);
  });

  it('Maple: 27 in × 35 ft → 2.44×27×35', () => {
    const r = calculateTreeValue({
      speciesId: 'maple',
      circumferenceCm: String(27 * CM_PER_IN),
      heightM: String(35 * M_PER_FT),
    });
    assert.equal(r.treeValueUsd, round2(2.44 * 27 * 35));
  });

  it('rejects non-positive size', () => {
    assert.throws(() =>
      calculateTreeValue({
        speciesId: 'beech',
        circumferenceCm: '0',
        heightM: '5',
      }),
    );
  });
});

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

{
  const worked = calculateTreeValue({ ...WORKED_EXAMPLE.inputs });
  assert.equal(worked.speciesName, WORKED_EXAMPLE.outputs.speciesName);
  assert.equal(worked.basicValue, WORKED_EXAMPLE.outputs.basicValue);
  assert.equal(worked.circumferenceIn, WORKED_EXAMPLE.outputs.circumferenceIn);
  assert.equal(worked.heightFt, WORKED_EXAMPLE.outputs.heightFt);
  assert.equal(worked.treeValueUsd, WORKED_EXAMPLE.outputs.treeValueUsd);
  assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
