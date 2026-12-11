import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { M3_TO_BUSHELS, calculateGrainBin } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('grain-bin', () => {
  it('round flat roof cylinder', () => {
    const r = calculateGrainBin({
      shape: 'round',
      roof: 'none',
      hasHopper: false,
      diameterM: 10,
      sidewallHeightM: 8,
      roofHeightM: 0,
      hopperHeightM: 0,
      lengthM: 0,
      widthM: 0,
      grainDensityKgM3: 750,
    });
    const expected = Math.PI * 25 * 8;
    assert.ok(Math.abs(r.volumeM3 - expected) < 1e-3);
    assert.ok(Math.abs(r.volumeBushels - expected * M3_TO_BUSHELS) < 1e-3);
    assert.ok(Math.abs(r.totalWeightKg - expected * 750) < 0.1);
  });

  it('rectangular box', () => {
    const r = calculateGrainBin({
      shape: 'rectangular',
      roof: 'none',
      hasHopper: false,
      diameterM: 0,
      sidewallHeightM: 5,
      roofHeightM: 0,
      hopperHeightM: 0,
      lengthM: 10,
      widthM: 4,
      grainDensityKgM3: 700,
    });
    assert.equal(r.volumeM3, 200);
    assert.equal(r.totalWeightKg, 140000);
  });

  it('rejects non-positive height', () => {
    assert.throws(() =>
      calculateGrainBin({
        shape: 'round',
        roof: 'none',
        hasHopper: false,
        diameterM: 10,
        sidewallHeightM: 0,
        roofHeightM: 0,
        hopperHeightM: 0,
        lengthM: 0,
        widthM: 0,
        grainDensityKgM3: 750,
      }),
    );
  });
});

{
  const example = calculateGrainBin({
    shape: WORKED_EXAMPLE.inputs.shape,
    roof: WORKED_EXAMPLE.inputs.roof,
    hasHopper: WORKED_EXAMPLE.inputs.hasHopper,
    diameterM: WORKED_EXAMPLE.inputs.diameterM,
    sidewallHeightM: WORKED_EXAMPLE.inputs.sidewallHeightM,
    roofHeightM: WORKED_EXAMPLE.inputs.roofHeightM,
    hopperHeightM: WORKED_EXAMPLE.inputs.hopperHeightM,
    lengthM: WORKED_EXAMPLE.inputs.lengthM,
    widthM: WORKED_EXAMPLE.inputs.widthM,
    grainDensityKgM3: WORKED_EXAMPLE.inputs.grainDensityKgM3,
  });
  assert.ok(Math.abs(example.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.ok(
    Math.abs(example.volumeBushels - WORKED_EXAMPLE.outputs.volumeBushels) < 1e-6,
  );
  assert.ok(
    Math.abs(example.totalWeightKg - WORKED_EXAMPLE.outputs.totalWeightKg) < 1e-6,
  );
}
