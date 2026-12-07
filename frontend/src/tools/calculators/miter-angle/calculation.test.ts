import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMiterAngle } from './calculation';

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
