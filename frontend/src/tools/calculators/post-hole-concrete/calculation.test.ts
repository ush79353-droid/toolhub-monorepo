import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePostHoleConcrete } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('post-hole-concrete', () => {
  it('Omni FAQ: 4×4 in post, 12×12 hole, 3 ft → 0.09877 yd³', () => {
    // Nominal 4 in; hole = 3× → 12 in; depth 3 ft
    const r = calculatePostHoleConcrete({
      shape: 'cuboid',
      widthM: 4 * 0.0254,
      thicknessM: 4 * 0.0254,
      depthM: 3 * 0.3048,
      postCount: 1,
    });
    const yd3 = r.concretePerPostM3 / 0.764554857984;
    assert.ok(Math.abs(yd3 - 0.09877) < 5e-5);
  });

  it('cylindrical uses 3× diameter hole', () => {
    const d = 0.1;
    const depth = 1;
    const r = calculatePostHoleConcrete({
      shape: 'cylindrical',
      diameterM: d,
      depthM: depth,
      postCount: 2,
    });
    const post = (Math.PI * d * d * depth) / 4;
    const hole = (Math.PI * (3 * d) ** 2 * depth) / 4;
    const per = hole - post;
    assert.ok(Math.abs(r.concretePerPostM3 - per) < 5e-9);
    assert.ok(Math.abs(r.concreteTotalM3 - 2 * per) < 5e-9);
  });

  it('rejects non-integer post count', () => {
    assert.throws(() =>
      calculatePostHoleConcrete({
        shape: 'cuboid',
        widthM: 0.1,
        thicknessM: 0.1,
        depthM: 1,
        postCount: 1.5,
      }),
    );
  });
});

{
  const example = calculatePostHoleConcrete({ ...WORKED_EXAMPLE.inputs });
  assert.ok(
    Math.abs(example.postVolumeM3 - WORKED_EXAMPLE.outputs.postVolumeM3) < 1e-6
  );
  assert.ok(
    Math.abs(example.holeVolumeM3 - WORKED_EXAMPLE.outputs.holeVolumeM3) < 1e-6
  );
  assert.ok(
    Math.abs(
      example.concretePerPostM3 - WORKED_EXAMPLE.outputs.concretePerPostM3
    ) < 1e-6
  );
  assert.ok(
    Math.abs(example.concreteTotalM3 - WORKED_EXAMPLE.outputs.concreteTotalM3) <
      1e-6
  );
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('post-hole-concrete/calculation.test.ts: ok');
