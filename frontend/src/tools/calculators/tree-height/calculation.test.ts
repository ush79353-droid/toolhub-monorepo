import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTreeHeight } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateTreeHeight', () => {
  it('below: d=10, β=45°, α=45° → h = 10+10 = 20', () => {
    const r = calculateTreeHeight({
      method: 'trigonometry',
      location: 'below',
      distanceM: '10',
      angleToTreetopDeg: '45',
      angleToBaseDeg: '45',
      humanHeightM: '',
      humanShadowM: '',
      treeShadowM: '',
    });
    assert.equal(r.heightM, 20);
    assert.equal(r.eyeLevelM, 10);
  });

  it('elevated: d=10, β=45°, α=30° → 10(1−1/√3)', () => {
    const r = calculateTreeHeight({
      method: 'trigonometry',
      location: 'elevated',
      distanceM: '10',
      angleToTreetopDeg: '45',
      angleToBaseDeg: '30',
      humanHeightM: '',
      humanShadowM: '',
      treeShadowM: '',
    });
    const expected = 10 * (1 - 1 / Math.sqrt(3));
    assert.ok(Math.abs(r.heightM - expected) < 1e-3);
  });

  it('shadow: 2 m person, 1 m shadow, 5 m tree shadow → 10 m', () => {
    const r = calculateTreeHeight({
      method: 'shadow',
      location: 'below',
      distanceM: '',
      angleToTreetopDeg: '',
      angleToBaseDeg: '',
      humanHeightM: '2',
      humanShadowM: '1',
      treeShadowM: '5',
    });
    assert.equal(r.heightM, 10);
  });

  it('rejects non-acute angles', () => {
    assert.throws(() =>
      calculateTreeHeight({
        method: 'trigonometry',
        location: 'level',
        distanceM: '5',
        angleToTreetopDeg: '90',
        angleToBaseDeg: '10',
        humanHeightM: '',
        humanShadowM: '',
        treeShadowM: '',
      }),
    );
  });
});

{
  const r = calculateTreeHeight({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(r.heightM - WORKED_EXAMPLE.outputs.heightM) < 1e-6);
  assert.ok(
    Math.abs((r.eyeLevelM ?? NaN) - (WORKED_EXAMPLE.outputs.eyeLevelM ?? NaN)) <
      1e-6,
  );
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('tree-height calculation.test.ts: ok');
