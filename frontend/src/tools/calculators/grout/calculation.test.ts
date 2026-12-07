import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGrout } from './calculation';

describe('grout', () => {
  it('2×1 m with 30×30 cm tiles, 3 mm gap, 10 mm depth', () => {
    const r = calculateGrout({
      lengthM: 2,
      widthM: 1,
      tileLengthCm: 30,
      tileWidthCm: 30,
      gapWidthMm: 3,
      gapDepthMm: 10,
    });
    // R = 900 / (30.3^2)
    const R = 900 / (30.3 * 30.3);
    const expectedVol = 2 * (1 - R) * 10_000 * 1;
    assert.ok(Math.abs(r.ratioR - R) < 1e-9);
    assert.ok(Math.abs(r.volumeCm3 - expectedVol) < 1e-6);
    // wet = V_m3 * 1600; dry = 50%; bags ceil(dry/1)
    const wet = (expectedVol / 1e6) * 1600;
    const dry = wet * 0.5;
    assert.ok(Math.abs(r.dryWeightKg - dry) < 1e-6);
    assert.equal(r.bagsNeeded, Math.ceil(dry - 1e-12));
  });

  it('zero gap → zero grout volume', () => {
    const r = calculateGrout({
      lengthM: 1,
      widthM: 1,
      tileLengthCm: 20,
      tileWidthCm: 20,
      gapWidthMm: 0,
      gapDepthMm: 5,
    });
    assert.equal(r.volumeCm3, 0);
    assert.equal(r.bagsNeeded, 0);
  });

  it('rejects non-positive tile', () => {
    assert.throws(() =>
      calculateGrout({
        lengthM: 1,
        widthM: 1,
        tileLengthCm: 0,
        tileWidthCm: 20,
        gapWidthMm: 2,
        gapDepthMm: 5,
      }),
    );
  });
});
