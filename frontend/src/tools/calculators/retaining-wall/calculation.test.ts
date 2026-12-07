import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  GRAVEL_DENSITY_KG_M3,
  calculateRetainingWall,
} from './calculation';

describe('retaining-wall', () => {
  it('matches Omni no-cap 3 m × 9 m with 25×38 cm blocks', () => {
    const r = calculateRetainingWall({
      includeCap: false,
      wallHeightM: 3,
      wallLengthM: 9,
      blockHeightM: 0.25,
      blockLengthM: 0.38,
      backfillThicknessM: 0.3,
      backfillLengthM: 9,
      backfillHeightM: 3,
      wallBlockPricePkr: 5,
      capBlockPricePkr: 0,
      gravelPricePerKgPkr: 0,
    });
    assert.equal(r.rows, 12);
    assert.equal(r.columns, 24);
    assert.equal(r.wallBlocks, 288);
    assert.equal(r.capBlocks, 0);
    assert.equal(r.backfillVolumeM3, 8.1);
    assert.equal(r.backfillWeightKg, round2(GRAVEL_DENSITY_KG_M3 * 8.1));
    assert.equal(r.wallBlocksCostPkr, 1440);
  });

  it('assigns cap row as one column of caps', () => {
    const r = calculateRetainingWall({
      includeCap: true,
      wallHeightM: 3,
      wallLengthM: 9,
      blockHeightM: 0.25,
      blockLengthM: 0.38,
      backfillThicknessM: 0.3,
      backfillLengthM: 9,
      backfillHeightM: 3,
      wallBlockPricePkr: 5,
      capBlockPricePkr: 6,
      gravelPricePerKgPkr: 0,
    });
    assert.equal(r.wallBlocks, 264);
    assert.equal(r.capBlocks, 24);
    assert.equal(r.capBlocksCostPkr, 144);
  });
});

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
