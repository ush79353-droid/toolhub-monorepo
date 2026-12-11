import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBrick } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Brick calculator', () => {
  it('5×2.5 m wall, 200×100×100 mm, 10 mm joint, 5% waste → 542 / 570', () => {
    // Independent: face = 0.21 × 0.11 = 0.0231 m²; 12.5 / 0.0231 ≈ 541.125 → 542
    // total = ceil(542 × 1.05) = 570
    const result = calculateBrick({
      wallType: 'single',
      wallLengthM: 5,
      wallHeightM: 2.5,
      brickLengthM: 0.2,
      brickHeightM: 0.1,
      brickWidthM: 0.1,
      mortarJointM: 0.01,
      wastePercent: 5,
      pricePerBrick: null,
    });
    assert.equal(result.wallAreaM2, 12.5);
    assert.equal(result.bricksNeeded, 542);
    assert.equal(result.totalBricks, 570);
  });

  it('double wall doubles the layer count', () => {
    const result = calculateBrick({
      wallType: 'double',
      wallLengthM: 5,
      wallHeightM: 2.5,
      brickLengthM: 0.2,
      brickHeightM: 0.1,
      brickWidthM: 0.1,
      mortarJointM: 0.01,
      wastePercent: 0,
      pricePerBrick: 0.5,
    });
    assert.equal(result.layers, 2);
    assert.equal(result.bricksNeeded, 1083);
    assert.equal(result.totalBricks, 1083);
    assert.equal(result.totalCost, 541.5);
  });

  it('rejects non-positive wall size', () => {
    assert.throws(() =>
      calculateBrick({
        wallType: 'single',
        wallLengthM: 0,
        wallHeightM: 2,
        brickLengthM: 0.2,
        brickHeightM: 0.1,
        brickWidthM: 0.1,
        mortarJointM: 0.01,
        wastePercent: 0,
        pricePerBrick: null,
      }),
    );
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const worked = calculateBrick(WORKED_EXAMPLE.inputs);
    assert.equal(worked.wallAreaM2, WORKED_EXAMPLE.outputs.wallAreaM2);
    assert.ok(
      Math.abs(worked.brickFaceM2 - WORKED_EXAMPLE.outputs.brickFaceM2) < 1e-6,
    );
    assert.equal(worked.layers, WORKED_EXAMPLE.outputs.layers);
    assert.equal(worked.bricksNeeded, WORKED_EXAMPLE.outputs.bricksNeeded);
    assert.equal(worked.wastePercent, WORKED_EXAMPLE.outputs.wastePercent);
    assert.equal(worked.totalBricks, WORKED_EXAMPLE.outputs.totalBricks);
    assert.equal(worked.pricePerBrick, WORKED_EXAMPLE.outputs.pricePerBrick);
    assert.equal(worked.totalCost, WORKED_EXAMPLE.outputs.totalCost);
    assert.equal(
      worked.interpretation,
      WORKED_EXAMPLE.outputs.interpretation,
    );
  });
});
