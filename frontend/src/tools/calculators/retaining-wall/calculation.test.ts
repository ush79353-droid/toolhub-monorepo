import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  GRAVEL_DENSITY_KG_M3,
  calculateRetainingWall,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const example = calculateRetainingWall({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.rows, WORKED_EXAMPLE.outputs.rows);
  assert.equal(example.columns, WORKED_EXAMPLE.outputs.columns);
  assert.equal(example.wallBlocks, WORKED_EXAMPLE.outputs.wallBlocks);
  assert.equal(example.capBlocks, WORKED_EXAMPLE.outputs.capBlocks);
  assert.ok(
    Math.abs(example.backfillVolumeM3 - WORKED_EXAMPLE.outputs.backfillVolumeM3) <
      1e-6,
  );
  assert.ok(
    Math.abs(
      example.backfillWeightKg - WORKED_EXAMPLE.outputs.backfillWeightKg,
    ) < 1e-6,
  );
  assert.equal(
    example.wallBlocksCostPkr,
    WORKED_EXAMPLE.outputs.wallBlocksCostPkr,
  );
  assert.equal(example.capBlocksCostPkr, WORKED_EXAMPLE.outputs.capBlocksCostPkr);
  assert.equal(example.gravelCostPkr, WORKED_EXAMPLE.outputs.gravelCostPkr);
  assert.equal(example.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
}

console.log('retaining-wall calculation.test.ts: ok');
