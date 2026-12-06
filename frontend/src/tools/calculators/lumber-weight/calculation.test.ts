import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateLumberWeight } from './calculation';

describe('lumber-weight', () => {
  it('Alder red 448.5 kg/m³ · 2×0.2×0.05 m → 0.02 m³ · 8.97 kg', () => {
    const r = calculateLumberWeight({
      densityKgM3: 448.5,
      lengthM: 2,
      widthM: 0.2,
      thicknessM: 0.05,
      quantity: 1,
    });
    assert.equal(r.volumePerPieceM3, 0.02);
    assert.equal(r.totalWeightKg, 8.97);
  });

  it('scales with quantity', () => {
    const r = calculateLumberWeight({
      densityKgM3: 448.5,
      lengthM: 2,
      widthM: 0.2,
      thicknessM: 0.05,
      quantity: 5,
    });
    assert.equal(r.totalVolumeM3, 0.1);
    assert.equal(r.totalWeightKg, 44.85);
  });
});
