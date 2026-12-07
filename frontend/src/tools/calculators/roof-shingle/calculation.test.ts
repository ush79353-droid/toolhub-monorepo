import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateRoofShingle,
  pitchMultiplierFromX12,
  SQ_M_PER_SQUARE,
} from './calculation';

describe('roof-shingle', () => {
  it('2:12 multiplier is ~1.0138', () => {
    assert.ok(Math.abs(pitchMultiplierFromX12(2) - 1.013793755) < 1e-8);
  });

  it('10×8 m at 2:12 → area, squares, ceil bundles', () => {
    const r = calculateRoofShingle({
      lengthM: 10,
      widthM: 8,
      pitchX12: 2,
      bundleCoverageM2: 2.3,
      bundleSize: 29,
    });
    const mult = pitchMultiplierFromX12(2);
    const area = 80 * mult;
    assert.ok(Math.abs(r.roofAreaM2 - area) < 1e-6);
    assert.ok(Math.abs(r.roofSquares - area / SQ_M_PER_SQUARE) < 1e-6);
    assert.equal(r.bundles, Math.ceil(area / 2.3 - 1e-12));
    assert.equal(r.shingles, r.bundles * 29);
  });

  it('rejects non-positive coverage', () => {
    assert.throws(() =>
      calculateRoofShingle({
        lengthM: 1,
        widthM: 1,
        pitchX12: 0,
        bundleCoverageM2: 0,
        bundleSize: 29,
      }),
    );
  });
});
