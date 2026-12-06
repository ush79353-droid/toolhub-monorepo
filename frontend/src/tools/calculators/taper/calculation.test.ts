import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTaper } from './calculation';

describe('taper', () => {
  it('computes T and half-angle from diameters and length', () => {
    // D1=20, Ds=10, Tl=50 → T=0.2; θ=atan(0.1) deg
    const r = calculateTaper({
      majorDiameterMm: 20,
      minorDiameterMm: 10,
      taperLengthMm: 50,
      taperRatio: null,
      halfAngleDeg: null,
    });
    assert.equal(r.taperRatio, 0.2);
    const expected = (Math.atan(0.1) * 180) / Math.PI;
    assert.ok(Math.abs(r.halfAngleDeg - Math.round(expected * 1e6) / 1e6) < 1e-9);
  });

  it('solves length from half-angle', () => {
    const theta = (Math.atan(0.1) * 180) / Math.PI;
    const r = calculateTaper({
      majorDiameterMm: 20,
      minorDiameterMm: 10,
      taperLengthMm: null,
      taperRatio: null,
      halfAngleDeg: theta,
    });
    assert.ok(Math.abs(r.taperLengthMm - 50) < 1e-6);
  });
});
