import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMiterAngle } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('miter angle', () => {
  it('Omni FAQ 10 cm × 15 cm at 120° → α≈40.89 β≈79.11', () => {
    const r = calculateMiterAngle({
      jointAngleDeg: 120,
      widthACm: 10,
      widthBCm: 15,
    });
    assert.ok(Math.abs(r.alphaDeg - 40.8934) < 0.01);
    assert.ok(Math.abs(r.betaDeg - 79.1066) < 0.01);
    assert.ok(Math.abs(r.alphaDeg + r.betaDeg - 120) < 1e-9);
  });

  it('equal widths split θ/2', () => {
    const r = calculateMiterAngle({
      jointAngleDeg: 90,
      widthACm: 5,
      widthBCm: 5,
    });
    assert.ok(Math.abs(r.alphaDeg - 45) < 1e-6);
    assert.ok(Math.abs(r.betaDeg - 45) < 1e-6);
  });

  it('rejects non-positive width', () => {
    assert.throws(() =>
      calculateMiterAngle({
        jointAngleDeg: 90,
        widthACm: 0,
        widthBCm: 5,
      }),
    );
  });
});

{
  const example = calculateMiterAngle({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.jointAngleDeg, WORKED_EXAMPLE.outputs.jointAngleDeg);
  assert.equal(example.widthACm, WORKED_EXAMPLE.outputs.widthACm);
  assert.equal(example.widthBCm, WORKED_EXAMPLE.outputs.widthBCm);
  assert.ok(Math.abs(example.alphaDeg - WORKED_EXAMPLE.outputs.alphaDeg) < 1e-6);
  assert.ok(Math.abs(example.betaDeg - WORKED_EXAMPLE.outputs.betaDeg) < 1e-6);
  assert.ok(Math.abs(example.sawAlphaDeg - WORKED_EXAMPLE.outputs.sawAlphaDeg) < 1e-6);
  assert.ok(Math.abs(example.sawBetaDeg - WORKED_EXAMPLE.outputs.sawBetaDeg) < 1e-6);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('miter-angle/calculation.test.ts: ok');
