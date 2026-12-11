import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateAsphalt } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('asphalt', () => {
  it('Omni sample 7×6 m × 5 cm @ 2300 → 4.83 t', () => {
    const r = calculateAsphalt({
      lengthM: 7,
      widthM: 6,
      thicknessCm: 5,
      densityKgM3: 2300,
      costPerTonnePkr: 120,
    });
    assert.ok(Math.abs(r.volumeM3 - 2.1) < 1e-9);
    assert.ok(Math.abs(r.weightT - 4.83) < 1e-9);
    assert.ok(Math.abs((r.totalCostPkr ?? 0) - 579.6) < 1e-9);
  });

  it('default density 2400 on 10×10 m × 10 cm → 24 t', () => {
    const r = calculateAsphalt({
      lengthM: 10,
      widthM: 10,
      thicknessCm: 10,
      densityKgM3: 2400,
    });
    assert.equal(r.areaM2, 100);
    assert.ok(Math.abs(r.volumeM3 - 10) < 1e-9);
    assert.ok(Math.abs(r.weightT - 24) < 1e-9);
  });

  it('solves width from area and length', () => {
    const r = calculateAsphalt({
      lengthM: 7,
      areaM2: 42,
      thicknessCm: 5,
      densityKgM3: 2300,
    });
    assert.ok(r.widthM !== null && Math.abs(r.widthM - 6) < 1e-9);
  });

  it('locks WORKED_EXAMPLE', () => {
    const example = calculateAsphalt({ ...WORKED_EXAMPLE.inputs });
    assert.equal(example.areaM2, WORKED_EXAMPLE.outputs.areaM2);
    assert.ok(
      Math.abs(example.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6,
    );
    assert.ok(
      Math.abs(example.weightT - WORKED_EXAMPLE.outputs.weightT) < 1e-6,
    );
    assert.ok(
      Math.abs(
        (example.totalCostPkr ?? 0) - WORKED_EXAMPLE.outputs.totalCostPkr,
      ) < 1e-6,
    );
    assert.equal(
      example.interpretation,
      WORKED_EXAMPLE.outputs.interpretation,
    );
  });
});
